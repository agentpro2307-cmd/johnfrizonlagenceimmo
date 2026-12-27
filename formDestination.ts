// Both the contact form and the dialog can request an appraisal.
export function formDestination(data: FormData) {
  const isEstimation = data.get('estimation') === 'oui'
    || data.get('project') === 'Faire estimer mon bien';
  if (isEstimation) {
    data.set('_subject', 'Nouvelle demande d’estimation');
    return 'https://formspree.io/f/maejazgp';
  }
  return 'https://formspree.io/f/xnpvlkqv';
}
