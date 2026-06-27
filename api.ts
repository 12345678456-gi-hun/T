import axios from 'axios'

export interface GenerateCodeResponse {
  code: string
  version: number
  error?: string
}

export interface DeployResponse {
  success: boolean
  url?: string
  error?: string
  deploymentId?: string
  status?: string
}

export async function generateCode(
  prompt: string,
  model: 'flash' | 'pro',
  geminiKey: string
): Promise<GenerateCodeResponse> {
  try {
    const response = await axios.post('/api/generate-code', {
      prompt,
      model,
      geminiKey
    })
    return response.data
  } catch (error) {
    throw new Error(`Failed to generate code: ${error}`)
  }
}

export async function deployToVercel(
  code: string,
  vercelToken: string
): Promise<DeployResponse> {
  try {
    const response = await axios.post('/api/deploy-vercel', {
      code,
      vercelToken
    })
    return response.data
  } catch (error) {
    throw new Error(`Failed to deploy: ${error}`)
  }
}

export async function generateBedrockModel(
  prompt: string,
  geminiKey: string
): Promise<{ model: string; error?: string }> {
  try {
    const response = await axios.post('/api/generate-bedrock', {
      prompt,
      geminiKey
    })
    return response.data
  } catch (error) {
    throw new Error(`Failed to generate Bedrock model: ${error}`)
  }
}
