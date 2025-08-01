// Utility functions for testing and quality assurance

export const testAccessibility = () => {
  const issues: string[] = [];
  
  // Check for missing alt attributes on images
  const images = document.querySelectorAll('img');
  images.forEach((img, index) => {
    if (!img.alt && !img.getAttribute('aria-label')) {
      issues.push(`Image ${index + 1} is missing alt text`);
    }
  });
  
  // Check for missing form labels
  const inputs = document.querySelectorAll('input, textarea, select');
  inputs.forEach((input, index) => {
    const id = input.id;
    const hasLabel = id && document.querySelector(`label[for="${id}"]`);
    const hasAriaLabel = input.getAttribute('aria-label');
    const hasAriaLabelledBy = input.getAttribute('aria-labelledby');
    
    if (!hasLabel && !hasAriaLabel && !hasAriaLabelledBy) {
      issues.push(`Form input ${index + 1} is missing a label`);
    }
  });
  
  // Check for missing heading hierarchy
  const headings = document.querySelectorAll('h1, h2, h3, h4, h5, h6');
  let previousLevel = 0;
  headings.forEach((heading, index) => {
    const level = parseInt(heading.tagName.charAt(1));
    if (level > previousLevel + 1) {
      issues.push(`Heading level skipped at heading ${index + 1}: ${heading.textContent?.slice(0, 50)}`);
    }
    previousLevel = level;
  });
  
  // Check for missing focus indicators
  const focusableElements = document.querySelectorAll('a, button, input, textarea, select, [tabindex]');
  focusableElements.forEach((element, index) => {
    const styles = window.getComputedStyle(element, ':focus');
    if (styles.outline === 'none' && !styles.boxShadow && !styles.border) {
      issues.push(`Focusable element ${index + 1} may be missing focus indicator`);
    }
  });
  
  return issues;
};

export const testPerformance = () => {
  const issues: string[] = [];
  
  // Check for large images
  const images = document.querySelectorAll('img');
  images.forEach((img, index) => {
    if (img.naturalWidth > 2000 || img.naturalHeight > 2000) {
      issues.push(`Image ${index + 1} is very large (${img.naturalWidth}x${img.naturalHeight})`);
    }
  });
  
  // Check for missing lazy loading
  images.forEach((img, index) => {
    if (!img.loading && img.getBoundingClientRect().top > window.innerHeight) {
      issues.push(`Image ${index + 1} below fold should use lazy loading`);
    }
  });
  
  // Check for unused CSS (basic check)
  const stylesheets = document.querySelectorAll('link[rel="stylesheet"]');
  if (stylesheets.length > 5) {
    issues.push(`Many stylesheets detected (${stylesheets.length}), consider combining`);
  }
  
  return issues;
};

export const testResponsiveness = () => {
  const issues: string[] = [];
  
  // Check for horizontal scrollbars
  if (document.body.scrollWidth > window.innerWidth) {
    issues.push('Horizontal scrollbar detected - content may overflow');
  }
  
  // Check for fixed widths that might cause issues
  const elements = document.querySelectorAll('*');
  elements.forEach((element, index) => {
    const styles = window.getComputedStyle(element);
    const width = styles.width;
    if (width && width.includes('px') && parseInt(width) > window.innerWidth) {
      issues.push(`Element ${index + 1} has fixed width larger than viewport`);
    }
  });
  
  return issues;
};

export const runAllTests = () => {
  console.group('🔍 Quality Assurance Tests');
  
  console.group('♿ Accessibility Tests');
  const accessibilityIssues = testAccessibility();
  if (accessibilityIssues.length === 0) {
    console.log('✅ No accessibility issues found');
  } else {
    console.warn('⚠️ Accessibility issues found:');
    accessibilityIssues.forEach(issue => console.warn(`- ${issue}`));
  }
  console.groupEnd();
  
  console.group('⚡ Performance Tests');
  const performanceIssues = testPerformance();
  if (performanceIssues.length === 0) {
    console.log('✅ No performance issues found');
  } else {
    console.warn('⚠️ Performance issues found:');
    performanceIssues.forEach(issue => console.warn(`- ${issue}`));
  }
  console.groupEnd();
  
  console.group('📱 Responsiveness Tests');
  const responsivenessIssues = testResponsiveness();
  if (responsivenessIssues.length === 0) {
    console.log('✅ No responsiveness issues found');
  } else {
    console.warn('⚠️ Responsiveness issues found:');
    responsivenessIssues.forEach(issue => console.warn(`- ${issue}`));
  }
  console.groupEnd();
  
  console.groupEnd();
  
  const totalIssues = accessibilityIssues.length + performanceIssues.length + responsivenessIssues.length;
  
  if (totalIssues === 0) {
    console.log('🎉 All tests passed! No issues found.');
  } else {
    console.warn(`⚠️ Found ${totalIssues} total issues that should be addressed.`);
  }
  
  return {
    accessibility: accessibilityIssues,
    performance: performanceIssues,
    responsiveness: responsivenessIssues,
    totalIssues
  };
};

// Run tests in development mode
if (import.meta.env.DEV) {
  // Run tests after page load
  window.addEventListener('load', () => {
    setTimeout(runAllTests, 1000);
  });
}
