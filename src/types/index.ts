export interface BoundaryResponse {
  type: 'soft' | 'clear' | 'wall'
  title: string
  message: string
  visualConcept: string
}

export interface GenerationResult {
  responses: BoundaryResponse[]
  reformedDoormateNote: string
  scenario: string
  timestamp: string
}

export interface User {
  id: string
  email: string
  created_at: string
}

export interface GenerationHistory {
  id: string
  user_id: string
  scenario: string
  responses: BoundaryResponse[]
  reformed_doormate_note: string
  created_at: string
}