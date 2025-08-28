package com.java.coreTemplate.model.dto;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "vannabase")
@Getter @Setter
@ToString
@NoArgsConstructor
@AllArgsConstructor
public class VannaBase {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "name", nullable = false, length = 100)
    private String name;

    @Column(name = "is_active")
    private boolean isActive;

    @Column(name = "description", length = 500)
    private String description;

    @Column(name = "created_at", updatable = false)
    private java.time.LocalDateTime createdAt;

    @Column(name = "updated_at")
    private java.time.LocalDateTime updatedAt;

    @Version
    private Long version;

    @PrePersist
    protected void onCreate() {
        createdAt = java.time.LocalDateTime.now();
        updatedAt = java.time.LocalDateTime.now();
    }

    @PreUpdate
    protected void onUpdate() {
        updatedAt = java.time.LocalDateTime.now();
    }

    // Optional field for additional metadata
    @Column(name = "metadata", columnDefinition = "JSON")
    private String metadata;

    // Boolean getter with 'is' prefix as required
    public boolean isIsActive() {
        return isActive;
    }

    // Optional field for soft delete flag
    @Column(name = "is_deleted", nullable = false)
    private boolean isDeleted = false;

    // Optional getter for deleted status
    public boolean isDeleted() {
        return isDeleted;
    }
}