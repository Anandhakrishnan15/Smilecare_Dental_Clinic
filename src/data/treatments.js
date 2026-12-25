import { images } from './images'

const treatmentList = [
  ['root-canal', 'Root Canal Treatment', 'Care for a tooth affected by deep decay or damage.', 'A dentist assesses the tooth and discusses appropriate options to address the affected inner tissue.', images.care],
  ['fillings', 'Dental Fillings', 'An option to discuss for certain cavities or minor tooth damage.', 'After an examination, a dentist can explain whether a filling may be suitable and what materials are available.', images.equipment],
  ['cleaning', 'Teeth Cleaning & Scaling', 'A professional cleaning visit focused on oral hygiene.', 'A dental professional can assess your oral health and explain the cleaning approach that is appropriate for you.', images.patient],
  ['whitening', 'Teeth Whitening', 'Ask about options for changing the appearance of tooth colour.', 'Suitability and expected outcomes vary. A dental consultation can help you understand the available options.', images.smile],
  ['braces', 'Braces', 'Orthodontic care options to discuss for tooth alignment.', 'A consultation can help determine whether orthodontic treatment is appropriate and what options may be available.', images.consultation],
  ['aligners', 'Clear Aligners', 'A discreet orthodontic option to ask the dental team about.', 'An assessment is needed to discuss eligibility, treatment considerations and available alternatives.', images.care],
  ['implants', 'Dental Implants', 'A tooth replacement option that may be considered after assessment.', 'A dentist can explain whether implant treatment is appropriate, including its stages, considerations and alternatives.', images.equipment],
  ['crowns-bridges', 'Crowns & Bridges', 'Restorative options that may be discussed for damaged or missing teeth.', 'Your dentist can assess your needs and explain whether a crown, bridge or another option may be suitable.', images.reception],
  ['extraction', 'Tooth Extraction', 'An option considered when a tooth needs to be removed.', 'A clinician will assess the tooth, discuss alternatives when relevant and explain what to expect from the procedure.', images.patient],
  ['dentures', 'Dentures', 'Removable tooth replacement options to discuss with a dentist.', 'The dental team can explain available denture options and how fit, function and care are assessed.', images.family],
  ['children', 'Children’s Dentistry', 'A friendly place to discuss a child’s dental care needs.', 'A parent or guardian can discuss a child’s concerns and ask the dental team about age-appropriate care.', images.family],
  ['cosmetic', 'Cosmetic Dentistry', 'Discuss options for concerns about the appearance of your smile.', 'A consultation can help set realistic expectations and explore options based on an individual assessment.', images.smile],
]

export const treatments = treatmentList.map(([id, name, summary, detail, image]) => ({
  id,
  name,
  summary,
  detail,
  image,
  problem: 'The reason for treatment varies from person to person and should be assessed by a qualified dental professional.',
  faqs: [
    { question: `Is ${name.toLowerCase()} right for me?`, answer: 'Only a dental professional can advise after understanding your concerns and examining your oral health.' },
    { question: 'What should I expect?', answer: 'The process, risks, benefits and alternatives depend on your individual assessment. Ask the clinician to explain your options before deciding.' },
  ],
  confirmed: false,
}))
