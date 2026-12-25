import { fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { AuthProvider } from '../context/AuthContext'
import Login from './Login'

describe('Login', () => {
  it('accepts a valid +254 phone number', () => {
    render(
      <MemoryRouter>
        <AuthProvider>
          <Login />
        </AuthProvider>
      </MemoryRouter>,
    )

    fireEvent.change(screen.getByLabelText(/phone number/i), {
      target: { value: '+254712345678' },
    })
    fireEvent.click(screen.getByRole('button', { name: /continue/i }))

    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  })

  it('rejects phone numbers that do not match the Kenyan format', () => {
    render(
      <MemoryRouter>
        <AuthProvider>
          <Login />
        </AuthProvider>
      </MemoryRouter>,
    )

    fireEvent.change(screen.getByLabelText(/phone number/i), {
      target: { value: '0712345678' },
    })
    fireEvent.click(screen.getByRole('button', { name: /continue/i }))

    expect(screen.getByRole('alert')).toHaveTextContent(
      'Enter a valid number in +254XXXXXXXXX format.',
    )
  })
})
