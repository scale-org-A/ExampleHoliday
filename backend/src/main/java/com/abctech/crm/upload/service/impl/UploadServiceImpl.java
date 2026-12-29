package com.abctech.crm.upload.service.impl;

import com.abctech.crm.exception.BusinessException;
import com.abctech.crm.exception.ResourceNotFoundException;
import com.abctech.crm.upload.entity.FileUpload;
import com.abctech.crm.upload.repository.FileUploadRepository;
import com.abctech.crm.upload.service.UploadService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.UUID;

@Slf4j
@Service
@RequiredArgsConstructor
@Transactional
public class UploadServiceImpl implements UploadService {

    private final FileUploadRepository fileUploadRepository;

    @Value("${app.upload.dir:uploads}")
    private String uploadDir;

    @Override
    public FileUpload uploadFile(MultipartFile file, String entityType, Long entityId) {
        if (file.isEmpty()) {
            throw new BusinessException("Cannot upload empty file", "UP4001");
        }

        try {
            // Ensure directory exists
            Path rootDir = Paths.get(uploadDir).toAbsolutePath().normalize();
            if (!Files.exists(rootDir)) {
                Files.createDirectories(rootDir);
            }

            String originalFilename = StringUtils.cleanPath(file.getOriginalFilename());
            String extension = "";
            int dotIndex = originalFilename.lastIndexOf('.');
            if (dotIndex > 0) {
                extension = originalFilename.substring(dotIndex);
            }

            String storedFilename = UUID.randomUUID().toString() + extension;
            Path targetLocation = rootDir.resolve(storedFilename);

            // Copy file to target location
            Files.copy(file.getInputStream(), targetLocation, StandardCopyOption.REPLACE_EXISTING);

            FileUpload fileUpload = FileUpload.builder()
                    .originalName(originalFilename)
                    .storedName(storedFilename)
                    .filePath(targetLocation.toString())
                    .fileSize(file.getSize())
                    .contentType(file.getContentType())
                    .entityType(entityType)
                    .entityId(entityId)
                    .build();

            FileUpload saved = fileUploadRepository.save(fileUpload);
            log.info("Uploaded file: {} stored as {}", originalFilename, storedFilename);
            return saved;
        } catch (IOException ex) {
            log.error("Could not store file: ", ex);
            throw new BusinessException("Could not store file. Please try again!", "UP5001");
        }
    }

    @Override
    @Transactional(readOnly = true)
    public FileUpload getFile(Long id) {
        return fileUploadRepository.findByIdAndIsDeletedFalse(id)
                .orElseThrow(() -> new ResourceNotFoundException("File", id));
    }
}