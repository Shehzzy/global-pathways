import Container from './Container';

export default function Section({ id, className = '', containerClassName = '', children, ...rest }) {
  return (
    <section id={id} className={`relative py-20 md:py-28 ${className}`} {...rest}>
      <Container className={containerClassName}>{children}</Container>
    </section>
  );
}
