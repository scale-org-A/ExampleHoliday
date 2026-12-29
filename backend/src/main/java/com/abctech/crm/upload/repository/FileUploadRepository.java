package com.abctech.crm.upload.repository;

import com.abctech.crm.upload.entity.FileUpload;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;

@Repository
public interface FileUploadRepository extends JpaRepository<FileUpload, Long> {
    Optional<FileUpload> findByIdAndIsDeletedFalse(Long id);
}