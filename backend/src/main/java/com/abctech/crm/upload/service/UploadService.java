package com.abctech.crm.upload.service;

import com.abctech.crm.upload.entity.FileUpload;
import org.springframework.web.multipart.MultipartFile;

public interface UploadService {
    FileUpload uploadFile(MultipartFile file, String entityType, Long entityId);
    FileUpload getFile(Long id);
}