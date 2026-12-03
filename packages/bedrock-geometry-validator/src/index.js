const isObject = (value) => value !== null && typeof value === "object" && !Array.isArray(value);
const isFiniteNumber = (value) => typeof value === "number" && Number.isFinite(value);

function issue(code, path, message, severity = "error") {
  return { code, path, message, severity };
}

/**
 * Validate the common Bedrock geometry JSON structure.
 * This is a structural validator, not a complete Mojang schema implementation
 * and not a renderer. Unsupported/advanced features are reported conservatively.
 */
export function validateGeometry(input) {
  const errors = [];
  const warnings = [];
  let document = input;

  if (typeof input === "string") {
    try {
      document = JSON.parse(input);
    } catch (error) {
      return {
        valid: false,
        errors: [issue("JSON_PARSE_ERROR", "$", error.message)],
        warnings: [],
        geometryCount: 0
      };
    }
  }

  if (!isObject(document)) {
    return {
      valid: false,
      errors: [issue("ROOT_NOT_OBJECT", "$", "Geometry document must be a JSON object.")],
      warnings,
      geometryCount: 0
    };
  }

  if (document.format_version === undefined) {
    warnings.push(issue("MISSING_FORMAT_VERSION", "$.format_version", "format_version is not specified.", "warning"));
  } else if (typeof document.format_version !== "string") {
    errors.push(issue("INVALID_FORMAT_VERSION", "$.format_version", "format_version must be a string."));
  }

  if (!Array.isArray(document['minecraft:geometry'])) {
    errors.push(issue("MISSING_GEOMETRY_ARRAY", "$['minecraft:geometry']", "Expected an array named minecraft:geometry."));
    return { valid: false, errors, warnings, geometryCount: 0 };
  }

  const geometries = document['minecraft:geometry'];
  if (geometries.length === 0) {
    warnings.push(issue("EMPTY_GEOMETRY_ARRAY", "$['minecraft:geometry']", "The geometry array is empty.", "warning"));
  }

  geometries.forEach((geometry, geometryIndex) => {
    const base = "$['minecraft:geometry'][" + geometryIndex + "]";
    if (!isObject(geometry)) {
      errors.push(issue("GEOMETRY_NOT_OBJECT", base, "Each geometry entry must be an object."));
      return;
    }

    const description = geometry.description;
    if (!isObject(description)) {
      errors.push(issue("MISSING_DESCRIPTION", base + ".description", "Geometry description is required."));
    } else {
      if (typeof description.identifier !== "string" || !description.identifier.trim()) {
        errors.push(issue("INVALID_IDENTIFIER", base + ".description.identifier", "A non-empty geometry identifier is required."));
      }
      for (const field of ["texture_width", "texture_height"]) {
        if (description[field] !== undefined && (!isFiniteNumber(description[field]) || description[field] <= 0)) {
          errors.push(issue("INVALID_TEXTURE_DIMENSION", base + ".description." + field, field + " must be a positive finite number."));
        }
      }
      if (description.visible_bounds_width !== undefined && (!isFiniteNumber(description.visible_bounds_width) || description.visible_bounds_width <= 0)) {
        errors.push(issue("INVALID_VISIBLE_BOUNDS", base + ".description.visible_bounds_width", "visible_bounds_width must be positive."));
      }
      if (description.visible_bounds_height !== undefined && (!isFiniteNumber(description.visible_bounds_height) || description.visible_bounds_height <= 0)) {
        errors.push(issue("INVALID_VISIBLE_BOUNDS", base + ".description.visible_bounds_height", "visible_bounds_height must be positive."));
      }
      if (description.visible_bounds_offset !== undefined &&
          (!Array.isArray(description.visible_bounds_offset) || description.visible_bounds_offset.length !== 3 || !description.visible_bounds_offset.every(isFiniteNumber))) {
        errors.push(issue("INVALID_VISIBLE_BOUNDS_OFFSET", base + ".description.visible_bounds_offset", "visible_bounds_offset must contain three finite numbers."));
      }
    }

    if (geometry.bones !== undefined && !Array.isArray(geometry.bones)) {
      errors.push(issue("BONES_NOT_ARRAY", base + ".bones", "bones must be an array."));
      return;
    }
    if (!Array.isArray(geometry.bones)) {
      warnings.push(issue("MISSING_BONES", base + ".bones", "No bones array was found.", "warning"));
      return;
    }

    const names = new Set();
    const parents = new Map();
    geometry.bones.forEach((bone, boneIndex) => {
      const bonePath = base + ".bones[" + boneIndex + "]";
      if (!isObject(bone)) {
        errors.push(issue("BONE_NOT_OBJECT", bonePath, "Each bone must be an object."));
        return;
      }
      if (typeof bone.name !== "string" || !bone.name.trim()) {
        errors.push(issue("INVALID_BONE_NAME", bonePath + ".name", "Bone name must be a non-empty string."));
      } else if (names.has(bone.name)) {
        errors.push(issue("DUPLICATE_BONE_NAME", bonePath + ".name", "Duplicate bone name: " + bone.name));
      } else {
        names.add(bone.name);
      }
      if (typeof bone.parent === "string" && bone.parent.trim()) parents.set(bone.name, bone.parent);

      for (const vectorField of ["pivot", "rotation"]) {
        if (bone[vectorField] !== undefined &&
            (!Array.isArray(bone[vectorField]) || bone[vectorField].length !== 3 || !bone[vectorField].every(isFiniteNumber))) {
          errors.push(issue("INVALID_BONE_VECTOR", bonePath + "." + vectorField, vectorField + " must contain three finite numbers."));
        }
      }
      if (bone.cubes !== undefined && !Array.isArray(bone.cubes)) {
        errors.push(issue("CUBES_NOT_ARRAY", bonePath + ".cubes", "cubes must be an array."));
      }
      if (!Array.isArray(bone.cubes)) return;

      bone.cubes.forEach((cube, cubeIndex) => {
        const cubePath = bonePath + ".cubes[" + cubeIndex + "]";
        if (!isObject(cube)) {
          errors.push(issue("CUBE_NOT_OBJECT", cubePath, "Each cube must be an object."));
          return;
        }
        for (const vectorField of ["origin", "size"]) {
          if (!Array.isArray(cube[vectorField]) || cube[vectorField].length !== 3 || !cube[vectorField].every(isFiniteNumber)) {
            errors.push(issue("INVALID_CUBE_VECTOR", cubePath + "." + vectorField, vectorField + " must contain three finite numbers."));
          }
        }
        if (Array.isArray(cube.size) && cube.size.some((n) => n < 0)) {
          errors.push(issue("NEGATIVE_CUBE_SIZE", cubePath + ".size", "Cube dimensions cannot be negative."));
        }
        if (cube.pivot !== undefined && (!Array.isArray(cube.pivot) || cube.pivot.length !== 3 || !cube.pivot.every(isFiniteNumber))) {
          errors.push(issue("INVALID_CUBE_PIVOT", cubePath + ".pivot", "Cube pivot must contain three finite numbers."));
        }
        if (cube.rotation !== undefined && (!Array.isArray(cube.rotation) || cube.rotation.length !== 3 || !cube.rotation.every(isFiniteNumber))) {
          errors.push(issue("INVALID_CUBE_ROTATION", cubePath + ".rotation", "Cube rotation must contain three finite numbers."));
        }
        if (cube.uv !== undefined && !(Array.isArray(cube.uv) || isObject(cube.uv))) {
          errors.push(issue("INVALID_CUBE_UV", cubePath + ".uv", "Cube UV must be an array or face-mapping object."));
        }
        if (isObject(cube.uv)) {
          for (const [face, uv] of Object.entries(cube.uv)) {
            if (!isObject(uv) || !Array.isArray(uv.uv) || uv.uv.length !== 2 || !uv.uv.every(isFiniteNumber)) {
              errors.push(issue("INVALID_FACE_UV", cubePath + ".uv." + face, "Face UV mapping must contain a two-number uv array."));
            }
            if (isObject(uv) && uv.uv_size !== undefined &&
                (!Array.isArray(uv.uv_size) || uv.uv_size.length !== 2 || !uv.uv_size.every(isFiniteNumber))) {
              errors.push(issue("INVALID_FACE_UV_SIZE", cubePath + ".uv." + face + ".uv_size", "uv_size must contain two finite numbers."));
            }
          }
        }
      });
    });

    for (const [boneName, parentName] of parents) {
      if (!names.has(parentName)) {
        errors.push(issue("MISSING_BONE_PARENT", base + ".bones", "Bone '" + boneName + "' references missing parent '" + parentName + "'."));
      }
    }

    // Detect parent cycles without requiring a particular bone order.
    for (const start of parents.keys()) {
      const seen = new Set();
      let current = start;
      while (parents.has(current)) {
        if (seen.has(current)) {
          errors.push(issue("BONE_PARENT_CYCLE", base + ".bones", "Bone parent hierarchy contains a cycle involving '" + current + "'."));
          break;
        }
        seen.add(current);
        current = parents.get(current);
      }
    }
  });

  return {
    valid: errors.length === 0,
    errors,
    warnings,
    geometryCount: geometries.length
  };
}
