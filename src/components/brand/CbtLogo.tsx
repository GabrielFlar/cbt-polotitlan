interface CbtLogoProps {
  variant?: 'icon' | 'full';
  className?: string;
}

/**
 * Logotipo institucional del CBT Polotitlán en vector SVG nítido.
 */
export function CbtLogo({ variant = 'icon', className = '' }: CbtLogoProps) {
  return (
    <img
      src={`${import.meta.env.BASE_URL}images/logo-cbt.svg`}
      alt="Logotipo CBT"
      className={
        className || (variant === 'full' ? 'h-10 w-auto' : 'h-7 w-auto')
      }
    />
  );
}
