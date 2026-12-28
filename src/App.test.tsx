import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it } from 'vitest'
import App from './App'

afterEach(() => {
  cleanup()
  localStorage.clear()
})

const button = (name: RegExp) => screen.getByRole('button', { name })

async function validate(text: string) {
  const user = userEvent.setup()
  render(<App />)
  await user.type(screen.getByLabelText('Identifiers'), text)
  await user.click(button(/^validate$/i))
  return user
}

describe('App', () => {
  it('disables validation for blank input', async () => {
    render(<App />)
    await userEvent.type(screen.getByLabelText('Identifiers'), '   {Enter}')
    expect((button(/^validate$/i) as HTMLButtonElement).disabled).toBe(true)
  })

  it('separates invalid from unrecognized and filters', async () => {
    const user = await validate('L17110MH1973PLC019786{Enter}X17110MH1973PLC019786{Enter}hello')
    expect(screen.getByText('3 checked: 1 valid, 1 invalid, 1 unrecognized')).toBeTruthy()
    await user.click(button(/^unrecognized 1/i))
    expect(screen.getByText('HELLO')).toBeTruthy()
    expect(screen.queryByText('L17110MH1973PLC019786')).toBeNull()
  })

  it('expands decoded details and shows an empty filter', async () => {
    const user = await validate('L17110MH1973PLC019786')
    const summary = screen.getByText('Decoded details')
    await user.click(summary)
    expect(summary.closest('details')?.open).toBe(true)
    await user.click(button(/^invalid 0/i))
    expect(screen.getByText('No invalid identifiers in this batch.')).toBeTruthy()
  })

  it('names a one person company', async () => {
    await validate('U72200KA2015OPC012345')
    expect(screen.getByText(/One Person Company\./)).toBeTruthy()
  })

  it('says why a short CIN is wrong', async () => {
    await validate('L17110MH1973PLC01978')
    expect(screen.getByText(/received 20/)).toBeTruthy()
  })

  it('copies an identifier', async () => {
    const user = await validate('AAA-1234')
    await user.click(button(/copy aaa-1234/i))
    expect(await navigator.clipboard.readText()).toBe('AAA-1234')
  })

  it('restores the saved draft', () => {
    localStorage.setItem('checks:draft', 'AAA-1234')
    render(<App />)
    expect((screen.getByLabelText('Identifiers') as HTMLTextAreaElement).value).toBe('AAA-1234')
  })
})
