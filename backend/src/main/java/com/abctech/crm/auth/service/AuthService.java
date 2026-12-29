package com.abctech.crm.auth.service;

import com.abctech.crm.auth.dto.request.LoginRequest;
import com.abctech.crm.auth.dto.request.RefreshTokenRequest;
import com.abctech.crm.auth.dto.request.RegisterRequest;
import com.abctech.crm.auth.dto.response.AuthResponse;

import com.abctech.crm.auth.dto.request.ForgotPasswordRequest;
import com.abctech.crm.auth.dto.request.ResetPasswordRequest;

/**
 * Authentication service interface.
 */
public interface AuthService {

    AuthResponse login(LoginRequest request);

    AuthResponse register(RegisterRequest request);

    AuthResponse refreshToken(RefreshTokenRequest request);

    void logout(String username);

    void forgotPassword(ForgotPasswordRequest request);

    void resetPassword(ResetPasswordRequest request);
}
