package com.abctech.crm.auth.service.impl;

import com.abctech.crm.auth.dto.request.LoginRequest;
import com.abctech.crm.auth.dto.request.RefreshTokenRequest;
import com.abctech.crm.auth.dto.request.RegisterRequest;
import com.abctech.crm.auth.dto.request.ForgotPasswordRequest;
import com.abctech.crm.auth.dto.request.ResetPasswordRequest;
import com.abctech.crm.auth.dto.response.AuthResponse;
import com.abctech.crm.auth.entity.RefreshToken;
import com.abctech.crm.auth.entity.PasswordResetToken;
import com.abctech.crm.auth.repository.RefreshTokenRepository;
import com.abctech.crm.auth.repository.PasswordResetTokenRepository;
import com.abctech.crm.auth.service.AuthService;
import com.abctech.crm.constant.ErrorCode;
import com.abctech.crm.exception.BusinessException;
import com.abctech.crm.exception.DuplicateResourceException;
import com.abctech.crm.exception.ResourceNotFoundException;
import com.abctech.crm.role.entity.Role;
import com.abctech.crm.role.repository.RoleRepository;
import com.abctech.crm.security.jwt.JwtProvider;
import com.abctech.crm.user.entity.User;
import com.abctech.crm.user.mapper.UserMapper;
import com.abctech.crm.user.repository.UserRepository;
import com.abctech.crm.mail.service.EmailService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.HashSet;
import java.util.Set;
import java.util.UUID;

/**
 * Authentication service implementation.
 */
@Slf4j
@Service
@RequiredArgsConstructor
@Transactional
public class AuthServiceImpl implements AuthService {

    private final UserRepository userRepository;
    private final RoleRepository roleRepository;
    private final RefreshTokenRepository refreshTokenRepository;
    private final PasswordResetTokenRepository passwordResetTokenRepository;
    private final EmailService emailService;
    private final JwtProvider jwtProvider;
    private final UserMapper userMapper;
    private final PasswordEncoder passwordEncoder;
    private final AuthenticationManager authenticationManager;

    @Override
    public AuthResponse login(LoginRequest request) {
        // Pre-check for locked status
        User userRecord = userRepository.findByEmailOrUsernameAndNotDeleted(request.getLogin()).orElse(null);
        if (userRecord != null && !userRecord.isAccountNonLocked()) {
            throw new BusinessException(
                    "Account is locked. Please try again after 15 minutes.",
                    ErrorCode.ACCOUNT_LOCKED, HttpStatus.UNAUTHORIZED);
        }

        Authentication authentication;
        try {
            authentication = authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(request.getLogin(), request.getPassword())
            );
        } catch (BadCredentialsException e) {
            if (userRecord != null) {
                int attempts = userRecord.getFailedAttempts() != null ? userRecord.getFailedAttempts() : 0;
                attempts++;
                userRecord.setFailedAttempts(attempts);
                if (attempts >= 5) {
                    userRecord.setLockedUntil(LocalDateTime.now().plusMinutes(15));
                    userRepository.save(userRecord);
                    throw new BusinessException(
                            "Account has been locked for 15 minutes due to 5 consecutive failed login attempts.",
                            ErrorCode.ACCOUNT_LOCKED, HttpStatus.UNAUTHORIZED);
                }
                userRepository.save(userRecord);
            }
            throw e;
        }

        User user = (User) authentication.getPrincipal();
        user.setFailedAttempts(0);
        user.setLockedUntil(null);
        userRepository.save(user);

        String accessToken = jwtProvider.generateToken(user);
        String refreshToken = generateAndSaveRefreshToken(user);

        log.info("User logged in: {} ({})", user.getUsername(), user.getEmail());

        return buildAuthResponse(accessToken, refreshToken, user);
    }

    @Override
    public AuthResponse register(RegisterRequest request) {
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new DuplicateResourceException("User", "email", request.getEmail());
        }
        if (userRepository.existsByUsername(request.getUsername())) {
            throw new DuplicateResourceException("User", "username", request.getUsername());
        }

        // New registrations always get SALES role
        Set<Role> roles = new HashSet<>();
        roleRepository.findByName("SALES").ifPresent(roles::add);

        User user = User.builder()
                .firstName(request.getFirstName())
                .lastName(request.getLastName())
                .email(request.getEmail())
                .username(request.getUsername())
                .password(passwordEncoder.encode(request.getPassword()))
                .phone(request.getPhone())
                .isActive(true)
                .roles(roles)
                .build();

        User saved = userRepository.save(user);
        log.info("New user registered: {} ({})", saved.getUsername(), saved.getEmail());

        String accessToken = jwtProvider.generateToken(saved);
        String refreshToken = generateAndSaveRefreshToken(saved);

        return buildAuthResponse(accessToken, refreshToken, saved);
    }

    @Override
    public AuthResponse refreshToken(RefreshTokenRequest request) {
        RefreshToken storedToken = refreshTokenRepository.findByToken(request.getRefreshToken())
                .orElseThrow(() -> new BusinessException(
                        "Invalid refresh token", ErrorCode.REFRESH_TOKEN_INVALID, HttpStatus.UNAUTHORIZED));

        if (!storedToken.isValid()) {
            throw new BusinessException(
                    "Refresh token has expired or been revoked",
                    ErrorCode.TOKEN_EXPIRED, HttpStatus.UNAUTHORIZED);
        }

        User user = storedToken.getUser();
        String newAccessToken = jwtProvider.generateToken(user);
        String newRefreshToken = generateAndSaveRefreshToken(user);

        log.info("Token refreshed for user: {}", user.getUsername());
        return buildAuthResponse(newAccessToken, newRefreshToken, user);
    }

    @Override
    public void logout(String username) {
        userRepository.findByEmailOrUsernameAndNotDeleted(username).ifPresent(user -> {
            refreshTokenRepository.revokeAllByUser(user);
            log.info("User logged out: {}", username);
        });
    }

    @Override
    public void forgotPassword(ForgotPasswordRequest request) {
        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new ResourceNotFoundException("User", "email", request.getEmail()));

        // Delete any existing reset token for this user
        passwordResetTokenRepository.findByUser(user).ifPresent(passwordResetTokenRepository::delete);

        String token = UUID.randomUUID().toString();
        PasswordResetToken resetToken = PasswordResetToken.builder()
                .token(token)
                .user(user)
                .expiryDate(LocalDateTime.now().plusMinutes(15))
                .build();

        passwordResetTokenRepository.save(resetToken);

        String emailText = "Hi " + user.getFullName() + ",\n\n"
                + "You requested a password reset. Please use the following token to reset your password:\n\n"
                + token + "\n\n"
                + "This token will expire in 15 minutes.\n\n"
                + "Regards,\n"
                + "Enterprise CRM Team";

        emailService.sendSimpleMessage(user.getEmail(), "Password Reset Request", emailText);
        log.info("Password reset token generated and sent to: {}", user.getEmail());
    }

    @Override
    public void resetPassword(ResetPasswordRequest request) {
        PasswordResetToken resetToken = passwordResetTokenRepository.findByToken(request.getToken())
                .orElseThrow(() -> new BusinessException("Invalid reset token", "RESET_TOKEN_INVALID", HttpStatus.BAD_REQUEST));

        if (resetToken.isExpired()) {
            passwordResetTokenRepository.delete(resetToken);
            throw new BusinessException("Reset token has expired", "RESET_TOKEN_EXPIRED", HttpStatus.BAD_REQUEST);
        }

        if (!request.getNewPassword().equals(request.getConfirmPassword())) {
            throw new BusinessException("New password and confirm password do not match", "PASSWORD_MISMATCH", HttpStatus.BAD_REQUEST);
        }

        User user = resetToken.getUser();
        user.setPassword(passwordEncoder.encode(request.getNewPassword()));
        user.setFailedAttempts(0);
        user.setLockedUntil(null);
        userRepository.save(user);

        passwordResetTokenRepository.delete(resetToken);
        log.info("Password successfully reset for user: {}", user.getUsername());
    }

    // ===== Private helpers =====

    private String generateAndSaveRefreshToken(User user) {
        String token = jwtProvider.generateRefreshToken(user);
        long refreshExpirationMs = jwtProvider.getRefreshExpiration();
        LocalDateTime expiresAt = LocalDateTime.now().plusSeconds(refreshExpirationMs / 1000);

        RefreshToken refreshToken = refreshTokenRepository.findByUser(user)
                .map(existingToken -> {
                    existingToken.setToken(token);
                    existingToken.setExpiresAt(expiresAt);
                    existingToken.setIsRevoked(false);
                    return existingToken;
                })
                .orElseGet(() -> RefreshToken.builder()
                        .token(token)
                        .user(user)
                        .expiresAt(expiresAt)
                        .isRevoked(false)
                        .build());

        refreshTokenRepository.save(refreshToken);
        return token;
    }

    private AuthResponse buildAuthResponse(String accessToken, String refreshToken, User user) {
        AuthResponse.UserInfo userInfo = userMapper.toUserInfo(user);

        return AuthResponse.builder()
                .accessToken(accessToken)
                .refreshToken(refreshToken)
                .tokenType("Bearer")
                .expiresIn(jwtProvider.getJwtExpiration() / 1000)
                .user(userInfo)
                .build();
    }
}
