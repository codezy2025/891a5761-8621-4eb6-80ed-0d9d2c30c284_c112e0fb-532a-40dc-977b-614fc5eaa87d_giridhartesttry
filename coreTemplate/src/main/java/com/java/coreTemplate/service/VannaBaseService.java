package com.java.coreTemplate.service;

import com.java.coreTemplate.model.dto.VannaBase;
import com.java.coreTemplate.repository.VannaBaseRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.dao.DataAccessException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

import static java.util.Objects.requireNonNull;

/**
 * Service class for managing VannaBase entities.
 * Provides business logic and transactional operations.
 */
@Service
@Transactional(readOnly = true)
public class VannaBaseService {

    private final VannaBaseRepository repository;

    @Autowired
    public VannaBaseService(VannaBaseRepository repository) {
        this.repository = requireNonNull(repository, "Repository must not be null");
    }

    /**
     * Saves a new or updates an existing VannaBase entity.
     *
     * @param entity the VannaBase entity to save
     * @return the saved VannaBase entity
     * @throws IllegalArgumentException if entity is null
     * @throws DataAccessException if a database error occurs
     */
    @Transactional
    public VannaBase save(VannaBase entity) {
        requireNonNull(entity, "Entity must not be null");
        return repository.save(entity);
    }

    /**
     * Finds a VannaBase entity by its ID.
     *
     * @param id the ID of the entity
     * @return an Optional containing the entity if found, empty otherwise
     * @throws IllegalArgumentException if ID is null
     */
    public Optional<VannaBase> findById(Long id) {
        requireNonNull(id, "ID must not be null");
        return repository.findById(id);
    }

    /**
     * Finds all active VannaBase entities (where isActive = true).
     *
     * @return a list of active VannaBase entities
     */
    public List<VannaBase> findAllActive() {
        return repository.findByIsActiveTrue();
    }

    /**
     * Finds all VannaBase entities, regardless of activation status.
     *
     * @return a list of all VannaBase entities
     */
    public List<VannaBase> findAll() {
        return repository.findAll();
    }

    /**
     * Finds a VannaBase entity by its unique identifier (UUID).
     *
     * @param uuid the UUID of the entity
     * @return an Optional containing the entity if found, empty otherwise
     * @throws IllegalArgumentException if UUID is null
     */
    public Optional<VannaBase> findByUuid(UUID uuid) {
        requireNonNull(uuid, "UUID must not be null");
        return repository.findByUuid(uuid);
    }

    /**
     * Checks if a VannaBase entity with the given ID exists.
     *
     * @param id the ID to check
     * @return true if entity exists, false otherwise
     */
    public boolean existsById(Long id) {
        requireNonNull(id, "ID must not be null");
        return repository.existsById(id);
    }

    /**
     * Deletes a VannaBase entity by ID.
     *
     * @param id the ID of the entity to delete
     * @throws IllegalArgumentException if ID is null
     * @throws DataAccessException if deletion fails due to database error
     */
    @Transactional
    public void deleteById(Long id) {
        requireNonNull(id, "ID must not be null");
        if (!repository.existsById(id)) {
            throw new IllegalArgumentException("Entity with ID " + id + " does not exist.");
        }
        repository.deleteById(id);
    }

    /**
     * Soft deletes a VannaBase entity by setting isActive to false.
     *
     * @param id the ID of the entity to deactivate
     * @throws IllegalArgumentException if ID is null or entity not found
     */
    @Transactional
    public void deactivateById(Long id) {
        requireNonNull(id, "ID must not be null");
        Optional<VannaBase> entityOpt = findById(id);
        if (entityOpt.isEmpty()) {
            throw new IllegalArgumentException("Entity with ID " + id + " not found.");
        }

        VannaBase entity = entityOpt.get();
        entity.setActive(false);
        repository.save(entity);
    }

    /**
     * Updates an existing VannaBase entity with new data.
     *
     * @param id the ID of the entity to update
     * @param updatedEntity the updated entity data
     * @return the updated entity
     * @throws IllegalArgumentException if ID or updatedEntity is null, or entity not found
     */
    @Transactional
    public VannaBase update(Long id, VannaBase updatedEntity) {
        requireNonNull(id, "ID must not be null");
        requireNonNull(updatedEntity, "Updated entity must not be null");

        return findById(id)
                .map(entity -> {
                    // Copy updated fields (customize as needed)
                    entity.setName(updatedEntity.getName());
                    entity.setDescription(updatedEntity.getDescription());
                    entity.setActive(updatedEntity.isActive());
                    // ... other fields

                    return repository.save(entity);
                })
                .orElseThrow(() -> new IllegalArgumentException("Entity with ID " + id + " not found."));
    }
}