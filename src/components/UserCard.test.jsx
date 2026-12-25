import { describe, expect, it, vi } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import UserCard from './UserCard'

const user = {
  id: 1,
  name: 'Leanne Graham',
  username: 'Bret',
  email: 'leanne@example.com',
  address: { city: 'Gwenborough' },
  company: { name: 'Romaguera-Crona' },
}

describe('UserCard', () => {
  it('renders the user name, email and city', () => {
    render(<UserCard user={user} onClick={() => {}} />)
    expect(screen.getByText('Leanne Graham')).toBeInTheDocument()
    expect(screen.getByText('leanne@example.com')).toBeInTheDocument()
    expect(screen.getByText('Gwenborough')).toBeInTheDocument()
  })

  it('calls onClick when the card is selected', () => {
    const handleClick = vi.fn()
    render(<UserCard user={user} onClick={handleClick} />)
    fireEvent.click(screen.getByRole('button', { name: /view leanne graham details/i }))
    expect(handleClick).toHaveBeenCalledTimes(1)
  })
})