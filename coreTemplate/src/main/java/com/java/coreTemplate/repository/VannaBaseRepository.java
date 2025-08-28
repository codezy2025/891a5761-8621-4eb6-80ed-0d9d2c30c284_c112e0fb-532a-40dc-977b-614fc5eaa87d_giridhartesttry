package com.java.coreTemplate.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import com.java.coreTemplate.model.dto.VannaBase;

import java.util.List;
import java.util.Optional;

@Repository
public interface VannaBaseRepository extends JpaRepository<VannaBase, Long> {

    // Custom Query: Find VannaBase by name (case-insensitive)
    Optional<VannaBase> findByNameIgnoreCase(String name);

    // Custom Query: Find all VannaBase entities by status
    List<VannaBase> findByStatus(String status);

    // Custom Query: Find by name and status (combined criteria)
    List<VannaBase> findByNameIgnoreCaseAndStatus(String name, String status);

    // Custom Query: Find by name containing a substring (case-insensitive)
    List<VannaBase> findByNameContainingIgnoreCase(String substring);

    // Custom Query: Find active VannaBase entries (status = "ACTIVE")
    List<VannaBase> findByStatusIgnoreCaseAndActiveTrue(String status);

    // Custom Query: Using JPQL with @Query for more complex logic
    @Query("SELECT vb FROM VannaBase vb WHERE vb.createdAt >= :startDate AND vb.status = :status")
    List<VannaBase> findByCreatedAtAfterAndStatus(@Param("startDate") java.time.LocalDateTime startDate,
                                                  @Param("status") String status);

    // Custom Query: Find by name or description (full-text search style)
    @Query("SELECT vb FROM VannaBase vb WHERE LOWER(vb.name) LIKE LOWER(CONCAT('%', :searchTerm, '%')) " +
           "OR LOWER(vb.description) LIKE LOWER(CONCAT('%', :searchTerm, '%'))")
    List<VannaBase> searchByNameOrDescription(@Param("searchTerm") String searchTerm);

    // Custom Query: Count total active VannaBase entries
    @Query("SELECT COUNT(vb) FROM VannaBase vb WHERE vb.status = :status AND vb.active = true")
    long countActiveByStatus(@Param("status") String status);

    // Custom Query: Find the latest VannaBase by creation date
    @Query("SELECT vb FROM VannaBase vb ORDER BY vb.createdAt DESC")
    List<VannaBase> findTop10ByOrderByCreatedAtDesc();

    // Optional: Check if a VannaBase with given name already exists
    boolean existsByNameIgnoreCase(String name);

    // Optional: Delete by name (if needed)
    void deleteByNameIgnoreCase(String name);
}