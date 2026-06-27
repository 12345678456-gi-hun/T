export function formatCode(code: string): string {
  return code.trim()
}

export function copyToClipboard(text: string): Promise<void> {
  return navigator.clipboard.writeText(text)
}

export function downloadFile(content: string, filename: string): void {
  const element = document.createElement('a')
  element.setAttribute(
    'href',
    'data:text/plain;charset=utf-8,' + encodeURIComponent(content)
  )
  element.setAttribute('download', filename)
  element.style.display = 'none'
  document.body.appendChild(element)
  element.click()
  document.body.removeChild(element)
}

export function generateProjectZip(code: string, projectName: string): string {
  const packageJson = {
    name: projectName.toLowerCase().replace(/\s+/g, '-'),
    version: '1.0.0',
    description: 'Generated with V0.DEV Ultimate',
    dependencies: {
      react: '^18.2.0',
      'react-dom': '^18.2.0',
      next: '^14.0.0',
      tailwindcss: '^3.3.0'
    },
    scripts: {
      dev: 'next dev',
      build: 'next build',
      start: 'next start'
    }
  }

  return JSON.stringify(packageJson, null, 2)
}

export function validateGeminiKey(key: string): boolean {
  return key.length > 0 && key.startsWith('AIza')
}

export function validateVercelToken(token: string): boolean {
  return token.length > 0
}

export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text
  return text.slice(0, maxLength) + '...'
}
