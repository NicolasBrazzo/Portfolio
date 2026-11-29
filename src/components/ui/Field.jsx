import { cx } from '@/lib/cx'
import { FormError } from './FormError'
import { Label } from './Label'

/**
 * Campo di un modulo, con l'etichetta sopra e l'eventuale errore sotto.
 * Le altre props vanno al campo (name, type, autoComplete, required…).
 *
 * - error     → testo dell'errore: dice cosa manca e come correggere
 * - multiline → textarea invece di input
 */
export function Field({ id, label, error, multiline = false, className, ...rest }) {
  const Control = multiline ? 'textarea' : 'input'
  const errorId = `${id}-error`

  return (
    <div className={cx('flex min-w-0 flex-col gap-2', className)}>
      <Label as="label" tone="soft" htmlFor={id}>
        {label}
      </Label>
      {/* aria-invalid c'è sempre: senza, alcuni screen reader danno per
          sbagliato un campo obbligatorio ancora vuoto */}
      <Control
        id={id}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        className={cx(
          'block w-full rounded-md border border-field-line bg-field px-4 text-body text-ink transition duration-200',
          'placeholder:text-placeholder placeholder:opacity-100',
          'focus:border-field-focus focus:shadow-field-focus focus:outline-hidden',
          'aria-invalid:border-danger aria-invalid:focus:border-danger aria-invalid:focus:shadow-field-error',
          multiline ? 'min-h-37.5 resize-y py-3' : 'h-12.5',
        )}
        {...rest}
      />
      {error && <FormError id={errorId}>{error}</FormError>}
    </div>
  )
}
