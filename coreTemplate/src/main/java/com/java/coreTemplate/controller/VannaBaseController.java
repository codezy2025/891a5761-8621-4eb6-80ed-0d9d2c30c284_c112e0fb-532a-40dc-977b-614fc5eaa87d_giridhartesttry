package com.java.coreTemplate.controller;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.java.coreTemplate.model.dto.VannaBase;
import com.java.coreTemplate.service.VannaBaseService;

import java.util.List;

@Tag(name = "VannaBase API", description = "Operations for managing VannaBase entities")
@RestController
@RequestMapping("/api/v1/vannabase")
public class VannaBaseController {

    private final VannaBaseService service;

    public VannaBaseController(VannaBaseService service) {
        this.service = service;
    }

    @Operation(
        summary = "Create a new VannaBase entity",
        description = "Saves a new VannaBase entity to the database.",
        requestBody = @io.swagger.v3.oas.annotations.parameters.RequestBody(
            description = "VannaBase object to be created",
            required = true,
            content = @Content(schema = @Schema(implementation = VannaBase.class))
        ),
        responses = {
            @ApiResponse(responseCode = "201", description = "VannaBase created successfully",
                content = @Content(schema = @Schema(implementation = VannaBase.class))),
            @ApiResponse(responseCode = "400", description = "Invalid input data")
        }
    )
    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public ResponseEntity<VannaBase> create(@RequestBody VannaBase entity) {
        VannaBase savedEntity = service.save(entity);
        return ResponseEntity.status(HttpStatus.CREATED).body(savedEntity);
    }

    @Operation(
        summary = "Get VannaBase by ID",
        description = "Retrieves a single VannaBase entity by its ID.",
        parameters = {
            @Parameter(name = "id", description = "The unique identifier of the VannaBase", required = true, example = "1")
        },
        responses = {
            @ApiResponse(responseCode = "200", description = "VannaBase found",
                content = @Content(schema = @Schema(implementation = VannaBase.class))),
            @ApiResponse(responseCode = "404", description = "VannaBase not found")
        }
    )
    @GetMapping("/{id}")
    public ResponseEntity<VannaBase> getById(@PathVariable Long id) {
        return service.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @Operation(
        summary = "Get all VannaBase entities with pagination",
        description = "Retrieves a paginated list of all VannaBase entities.",
        parameters = {
            @Parameter(name = "page", description = "Page number (0-based)", example = "0"),
            @Parameter(name = "size", description = "Number of items per page", example = "10"),
            @Parameter(name = "sort", description = "Sorting field (e.g., 'id,asc' or 'name,desc')", example = "id,asc")
        },
        responses = {
            @ApiResponse(responseCode = "200", description = "List of VannaBase entities",
                content = @Content(schema = @Schema(implementation = Page.class)))
        }
    )
    @GetMapping
    public ResponseEntity<Page<VannaBase>> getAll(
            @PageableDefault(page = 0, size = 10, sort = "id", direction = Sort.Direction.ASC)
            Pageable pageable) {
        Page<VannaBase> page = service.findAll(pageable);
        return ResponseEntity.ok(page);
    }

    @Operation(
        summary = "Update an existing VannaBase entity",
        description = "Updates an existing VannaBase entity by ID. Returns the updated entity.",
        parameters = {
            @Parameter(name = "id", description = "The unique identifier of the VannaBase to update", required = true, example = "1")
        },
        responses = {
            @ApiResponse(responseCode = "200", description = "VannaBase updated successfully",
                content = @Content(schema = @Schema(implementation = VannaBase.class))),
            @ApiResponse(responseCode = "404", description = "VannaBase not found"),
            @ApiResponse(responseCode = "400", description = "Invalid input data")
        }
    )
    @PutMapping("/{id}")
    public ResponseEntity<VannaBase> update(@PathVariable Long id, @RequestBody VannaBase entity) {
        return service.findById(id)
                .map(existing -> {
                    entity.setId(id); // Ensure ID is preserved
                    VannaBase updated = service.save(entity);
                    return ResponseEntity.ok(updated);
                })
                .orElse(ResponseEntity.notFound().build());
    }

    @Operation(
        summary = "Delete a VannaBase entity",
        description = "Deletes a VannaBase entity by its ID.",
        parameters = {
            @Parameter(name = "id", description = "The unique identifier of the VannaBase to delete", required = true, example = "1")
        },
        responses = {
            @ApiResponse(responseCode = "204", description = "VannaBase deleted successfully"),
            @ApiResponse(responseCode = "404", description = "VannaBase not found")
        }
    )
    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        if (service.findById(id).isPresent()) {
            service.deleteById(id);
            return ResponseEntity.noContent().build();
        } else {
            return ResponseEntity.notFound().build();
        }
    }

    @Operation(
        summary = "Search VannaBase entities by name (partial match)",
        description = "Finds VannaBase entities where the name contains the given text (case-insensitive).",
        parameters = {
            @Parameter(name = "name", description = "Partial name to search for", example = "test"),
            @Parameter(name = "page", description = "Page number (0-based)", example = "0"),
            @Parameter(name = "size", description = "Number of items per page", example = "10")
        },
        responses = {
            @ApiResponse(responseCode = "200", description = "List of matching VannaBase entities",
                content = @Content(schema = @Schema(implementation = Page.class)))
        }
    )
    @GetMapping("/search")
    public ResponseEntity<Page<VannaBase>> searchByName(
            @RequestParam String name,
            @PageableDefault(page = 0, size = 10) Pageable pageable) {
        Page<VannaBase> results = service.findByNameContainingIgnoreCase(name, pageable);
        return ResponseEntity.ok(results);
    }
}