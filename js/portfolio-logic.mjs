/**
 * Pure portfolio logic: filtering, validation, and interactive 3D tilt math.
 * Shared by browser runtime (js/main.js) and Node unit tests (tests/portfolio.test.ts).
 */

/**
 * Normalizes a text query for case-insensitive matching.
 * @param {string} value
 * @returns {string}
 */
export function normalizeQuery(value) {
  return String(value || '').trim().toLowerCase();
}

/**
 * Checks if a single project record matches stack and search filters.
 * @param {object} project
 * @param {string} activeStack
 * @param {string} rawQuery
 * @returns {boolean}
 */
export function matchesStackAndQuery(project, activeStack = 'all', rawQuery = '') {
  const stackList = Array.isArray(project.stackKeys) ? project.stackKeys : [];
  const stackMatch = activeStack === 'all' || stackList.includes(activeStack);
  if (!stackMatch) return false;

  const query = normalizeQuery(rawQuery);
  if (!query) return true;

  const haystack = [
    project.title,
    project.summary,
    project.typeLabel,
    project.statusLabel,
    project.role,
    ...(project.technologies || []),
    ...(project.keywords || [])
  ]
    .filter(Boolean)
    .join(' ')
    .toLowerCase();

  return haystack.includes(query);
}

/**
 * Filters a list of projects by category, stack, and search query,
 * and computes category counts constrained by current stack & search.
 * @param {Array<object>} projects
 * @param {{ category?: string, stack?: string, query?: string }} filters
 */
export function filterProjects(projects, filters = {}) {
  const activeCategory = filters.category || 'all';
  const activeStack = filters.stack || 'all';
  const query = normalizeQuery(filters.query || '');

  const counts = { all: 0, client: 0, product: 0, development: 0 };
  const visible = [];

  for (const project of projects) {
    const metaMatch = matchesStackAndQuery(project, activeStack, query);
    if (metaMatch) {
      counts.all += 1;
      if (Object.prototype.hasOwnProperty.call(counts, project.category)) {
        counts[project.category] += 1;
      }
    }

    if (metaMatch && (activeCategory === 'all' || project.category === activeCategory)) {
      visible.push(project);
    }
  }

  return {
    visible,
    counts,
    total: projects.length,
    isFiltered: activeCategory !== 'all' || activeStack !== 'all' || query !== ''
  };
}

/**
 * Validates an individual contact form field.
 * @param {'fname'|'lname'|'femail'|'fphone'|'fservice'|'fmsg'} fieldId
 * @param {string} value
 * @returns {string} Empty string if valid, or human-readable error message.
 */
export function validateContactField(fieldId, value) {
  const trimmed = String(value || '').trim();

  switch (fieldId) {
    case 'fname': {
      if (!trimmed) return 'Please enter your first name.';
      if (trimmed.length < 2) return 'First name must be at least 2 characters.';
      if (!/^[A-Za-zÀ-ÖØ-öø-ÿ' .-]{2,60}$/.test(trimmed)) {
        return 'Please enter a valid name without numbers or special symbols.';
      }
      return '';
    }
    case 'lname': {
      if (!trimmed) return '';
      if (trimmed.length < 2) return 'Last name must be at least 2 characters if provided.';
      if (!/^[A-Za-zÀ-ÖØ-öø-ÿ' .-]{2,60}$/.test(trimmed)) {
        return 'Please enter a valid last name.';
      }
      return '';
    }
    case 'femail': {
      if (!trimmed) return 'Please enter your email address.';
      if (/\s/.test(trimmed) || trimmed.includes('..')) {
        return 'Email addresses cannot contain spaces or consecutive dots.';
      }
      if (!/^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/.test(trimmed)) {
        return 'Please enter a valid email address (e.g., name@company.com).';
      }
      return '';
    }
    case 'fphone': {
      if (!trimmed) return '';
      if (!/^[+\d\s().-]+$/.test(trimmed)) {
        return 'Phone number may only contain digits, +, spaces, hyphens, or parentheses.';
      }
      const digitsOnly = trimmed.replace(/\D/g, '');
      if (digitsOnly.length < 7 || digitsOnly.length > 15) {
        return 'Please enter a valid phone or WhatsApp number (7–15 digits).';
      }
      return '';
    }
    case 'fservice': {
      if (!trimmed) return 'Please select the service you need.';
      return '';
    }
    case 'fmsg': {
      if (!trimmed) return 'Please share a brief overview of your project.';
      if (trimmed.length < 20) {
        const rem = 20 - trimmed.length;
        return `Please add at least 20 characters (${rem} more) so I understand your scope.`;
      }
      if (trimmed.length > 1500) {
        return 'Project details must be 1500 characters or fewer.';
      }
      return '';
    }
    default:
      return '';
  }
}

/**
 * Validates the entire contact payload.
 * @param {{ fname?: string, lname?: string, femail?: string, fphone?: string, fservice?: string, fmsg?: string }} payload
 */
export function validateContactForm(payload) {
  const fields = ['fname', 'lname', 'femail', 'fphone', 'fservice', 'fmsg'];
  const errors = {};
  let errorCount = 0;

  for (const field of fields) {
    const err = validateContactField(field, payload[field] || '');
    if (err) {
      errors[field] = err;
      errorCount += 1;
    }
  }

  return {
    valid: errorCount === 0,
    errorCount,
    errors
  };
}

/**
 * Computes bounded 3D perspective tilt angles from normalized pointer coordinates [-0.5, 0.5].
 * Returns zero tilt when reduced motion is preferred.
 * @param {number} normX
 * @param {number} normY
 * @param {number} maxDeg
 * @param {boolean} reducedMotion
 */
export function computeTiltTransform(normX, normY, maxDeg = 5, reducedMotion = false) {
  if (reducedMotion) {
    return { rotateX: 0, rotateY: 0 };
  }
  const clamp = (n, min, max) => Math.max(min, Math.min(max, n));
  const cx = clamp(Number(normX) || 0, -0.5, 0.5);
  const cy = clamp(Number(normY) || 0, -0.5, 0.5);
  return {
    rotateX: Number((-cy * maxDeg * 2).toFixed(2)),
    rotateY: Number((cx * maxDeg * 2).toFixed(2))
  };
}

/**
 * Selects an authentic AI/automation tool by id, falling back to the first tool.
 * @param {Array<object>} tools
 * @param {string} toolId
 */
export function selectEcosystemTool(tools, toolId) {
  if (!Array.isArray(tools) || tools.length === 0) return null;
  const found = tools.find((item) => item.id === toolId);
  return found || tools[0];
}

/**
 * Resolves a bounded engagement journey step by zero-based index or 1-based step code.
 * @param {Array<object>} steps
 * @param {number} index
 */
export function getEngagementStep(steps, index = 0) {
  if (!Array.isArray(steps) || steps.length === 0) return null;
  const numeric = Number.isFinite(Number(index)) ? Math.trunc(Number(index)) : 0;
  const safeIndex = Math.max(0, Math.min(steps.length - 1, numeric));
  return {
    step: steps[safeIndex],
    index: safeIndex,
    total: steps.length
  };
}

