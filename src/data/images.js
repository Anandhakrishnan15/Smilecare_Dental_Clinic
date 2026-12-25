const pexels = (id, width = 1400) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&fm=webp&w=${width}`

export const images = {
  hero: {
    src: pexels('3845810', 1800),
    alt: 'Dentist welcoming a patient in a bright treatment room',
  },
  reception: {
    src: pexels('6812453', 1400),
    alt: 'Bright dental treatment room with a modern dental chair',
  },
  consultation: {
    src: pexels('3845766', 1400),
    alt: 'Dental professional carefully examining a patient',
  },
  care: {
    src: pexels('3845747', 1200),
    alt: 'Dentist providing attentive care during a patient visit',
  },
  patient: {
    src: pexels('6627446', 1200),
    alt: 'Patient speaking with a dental professional during a visit',
  },
  equipment: {
    src: pexels('6812456', 1200),
    alt: 'Dental professional using diagnostic equipment in a clinic',
  },
  smile: {
    src: pexels('3845767', 1200),
    alt: 'Close view of a patient receiving a dental examination',
  },
  family: {
    src: pexels('3845810', 1100),
    alt: 'A patient and dental professional sharing a conversation',
  },
  gallery: [
    {
      src: pexels('6812540', 1300),
      alt: 'Dental team preparing equipment for a patient visit',
    },
    {
      src: pexels('6812456', 1100),
      alt: 'Modern dental imaging equipment in use',
    },
    {
      src: pexels('6627446', 1100),
      alt: 'Dental team discussing care with a patient',
    },
  ],
}
