import PropTypes from 'prop-types'

export function MessageCard({
  avatarUrl,
  avatarAlt,
  avatarFallback,
  name,
  role,
  time,
  statusTone = 'neutral',
  message,
  actionLabel,
  onAction,
  children,
}) {
  const fallback = avatarFallback || name?.charAt(0)?.toUpperCase() || '?'

  return (
    <article className="message-card">
      <div className="message-card__avatar">
        {avatarUrl ? (
          <img src={avatarUrl} alt={avatarAlt || name} />
        ) : (
          <span aria-hidden="true">{fallback}</span>
        )}
        <span
          className={`message-card__status message-card__status--${statusTone}`}
          aria-hidden="true"
        />
      </div>

      <div className="message-card__content">
        <div className="message-card__meta">
          <strong className="message-card__name">{name}</strong>
          <span className="message-card__role">{role}</span>
          <time className="message-card__time">{time}</time>
        </div>

        <div className="message-card__body">{children || message}</div>

        {actionLabel &&
          (onAction ? (
            <button
              type="button"
              className="message-card__action"
              onClick={onAction}
            >
              {actionLabel}
            </button>
          ) : (
            <span className="message-card__complete">{actionLabel}</span>
          ))}
      </div>
    </article>
  )
}

MessageCard.propTypes = {
  avatarUrl: PropTypes.string,
  avatarAlt: PropTypes.string,
  avatarFallback: PropTypes.string,
  name: PropTypes.string.isRequired,
  role: PropTypes.string,
  time: PropTypes.string,
  statusTone: PropTypes.string,
  message: PropTypes.node,
  actionLabel: PropTypes.string,
  onAction: PropTypes.func,
  children: PropTypes.node,
}
