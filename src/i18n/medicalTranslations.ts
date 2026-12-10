export type AppLang = 'en' | 'ku';

export interface MedicalTranslations {
  common: {
    university: string;
    college: string;
    adultClinic: string;
    subtitleStage: string;
    stepOf: (step: number, total: number) => string;
    back: string;
    saveNext: string;
    saveComplete: string;
    saving: string;
    savedRecords: (count: number) => string;
    savedShort: (count: number) => string;
    newPatientDraft: string;
    newPatient: string;
    activePatientDraft: string;
    yes: string;
    no: string;
    unknown: string;
    unkShort: string;
    none: string;
    optional: string;
    remove: string;
    cancel: string;
    clearReset: string;
    open: string;
    close: string;
    notAppliedNA: string;
    na: string;
    details: string;
    status: string;
    item: string;
    score: string;
    mark: string;
    notes: string;
    yrs: string;
  };
  steps: Record<number, { shortTitle: string; headerLabel: string }>;
  stepLocks: {
    step1: string;
    step2: string;
    step3: string;
  };
  validation: {
    step1Banner: string;
    step1Footer: string;
    step1InvalidStudent: string;
    supervisorRequired: string;
    studentRequired: string;
    dateRequired: string;
    step2Banner: string;
    step2Footer: string;
    step3Banner: string;
    step3Footer: string;
    patientNameRequired: string;
    genderRequired: string;
    ageRequired: string;
    maritalRequired: string;
    educationRequired: string;
    occupationRequired: string;
    residenceRequired: string;
    bloodGroupRequired: string;
    admissionDateRequired: string;
    wardRequired: string;
    physicianRequired: string;
    chiefComplaintRequired: string;
    psychRequired: string;
  };
  savedModal: {
    title: string;
    subtitle: string;
    empty: string;
    unnamedPatient: string;
    studentLabel: string;
    deleteLabel: string;
  };
  step1: {
    medicalSiteNotice: string;
    sectionsTitle: string;
    workflowItems: string[];
    caseDetailsTitle: string;
    caseDetailsDesc: string;
    supervisor: string;
    supervisorPlaceholder: string;
    studentName: string;
    studentPlaceholder: string;
    date: string;
    knownCase: string;
    knownCasePlaceholder: string;
    resetDialogTitle: string;
    resetDialogBody: string;
  };
  step2: {
    hygieneReminder: string;
    demographicsTitle: string;
    patientName: string;
    patientNamePlaceholder: string;
    gender: string;
    male: string;
    female: string;
    age: string;
    maritalStatus: string;
    maritalOptions: Record<'Single' | 'Married' | 'Divorced' | 'Widowed', string>;
    educationLevel: string;
    educationOptions: Record<string, string>;
    occupation: string;
    occupationPlaceholder: string;
    residence: string;
    residencePlaceholder: string;
    bloodGroup: string;
    admissionTitle: string;
    admissionDate: string;
    hospitalWard: string;
    hospitalWardPlaceholder: string;
    admittingPhysician: string;
    admittingPhysicianPlaceholder: string;
    modeOfArrival: string;
    arrivalModes: Record<'Walk-in' | 'Family' | 'Ambulance', string>;
    arrivalNotesPlaceholder: string;
    chiefComplaintLabel: string;
    chiefComplaintPlaceholder: string;
    socratesTitle: string;
    socratesBadge: string;
    socratesFields: Record<
      'site' | 'onset' | 'character' | 'radiation' | 'associations' | 'time' | 'exacerbating' | 'relieving',
      { label: string; placeholder: string }
    >;
    severity: string;
    extraNotePlaceholder: string;
    addExtraNote: string;
  };
  step3: {
    pmhTitle: string;
    pmhBadge: string;
    pmhConditions: Record<string, string>;
    pmhExtraPlaceholder: string;
    addExtraNote: string;
    surgicalTitle: string;
    pshLabel: string;
    pshPlaceholder: string;
    hospTitle: string;
    when: string;
    whenPlaceholder: string;
    reason: string;
    reasonPlaceholder: string;
    addHosp: string;
    psychTitle: string;
    psychSubtitle: string;
    psychConditions: Record<string, string>;
    familyHistory: string;
    familyPlaceholder: string;
    allergyHistory: string;
    safetyCheck: string;
    foodAllergy: string;
    foodAllergyPlaceholder: string;
    drugAllergy: string;
    drugAllergyPlaceholder: string;
    drugHistoryTitle: string;
    medicationNum: (idx: number) => string;
    drugName: string;
    drugNamePlaceholder: string;
    drugGroup: string;
    drugGroupPlaceholder: string;
    dosage: string;
    dosagePlaceholder: string;
    frequency: string;
    frequencyPlaceholder: string;
    route: string;
    routeOptions: Record<'Oral' | 'IV Infusion' | 'IM' | 'SC' | 'Other', string>;
    drugNote: string;
    drugNotePlaceholder: string;
    addDrug: string;
  };
  step4: {
    socialTitle: string;
    smokingQ: string;
    smokingPlaceholder: string;
    cigPerDayUnit: string;
    vapes: string;
    vapesPlaceholder: string;
    hookah: string;
    hookahPlaceholder: string;
    alcoholQ: string;
    alcoholPlaceholder: string;
    illicitDrugs: string;
    illicitDrugsPlaceholder: string;
    immunizationTitle: string;
    vaccines: Record<string, string>;
    vitalsTitle: string;
    bp: string;
    pr: string;
    temp: string;
    spo2: string;
    rr: string;
  };
  step5: {
    title: string;
    systems: Record<string, { title: string; items: Record<string, string> }>;
    extraPlaceholder: string;
    addExtraNote: string;
  };
  step6: {
    gcsTitle: string;
    eyeTitle: string;
    verbalTitle: string;
    motorTitle: string;
    maxLabel: (n: number) => string;
    eyeOptions: Record<number, string>;
    verbalOptions: Record<number, string>;
    motorOptions: Record<number, string>;
    painTitle: string;
    scoreBadge: (s: number) => string;
    numericalScale: string;
    pain0: string;
    pain5: string;
    pain10: string;
    wongBakerTitle: string;
    faces: Record<number, string>;
  };
  step7: {
    mrsTitle: string;
    mrsOptions: Record<number, string>;
    edemaTitle: string;
    noEdema: string;
    gradeCol: string;
    depthCol: string;
    reboundCol: string;
    edemaGrades: Record<'1' | '2' | '3' | '4', { title: string; depth: string; rebound: string }>;
    edemaLocationPlaceholder: string;
    addLocationNote: string;
  };
  step8: {
    chart1Title: string;
    readOnlyRef: string;
    physParamScoring: string;
    swipeTable: string;
    physParamCol: string;
    scoreCol: string;
    chart1Rows: {
      rr: string;
      spo2_1: string;
      spo2_2: string;
      airO2: string;
      sbp: string;
      pulse: string;
      consciousness: string;
      temp: string;
      oxygen: string;
      air: string;
      alert: string;
      scale2Air: string;
      scale2O2_1: string;
      scale2O2_2: string;
      scale2O2_3: string;
    };
    riskTableTitle: string;
    newScoreCol: string;
    clinicalRiskCol: string;
    responseCol: string;
    agg04: string;
    redScore: string;
    agg56: string;
    agg7Plus: string;
    chart3Title: string;
    riskSuffix: string;
    fullName: string;
    fullNamePlaceholder: string;
    dob: string;
    dateOfAdmission: string;
    obsDate: string;
    obsTime: string;
    rangeValueCol: string;
    sections: Record<'rr' | 'air' | 'bp' | 'pulse' | 'avpu' | 'temp', string>;
    airRows: {
      air: string;
      o2flow: string;
      o2device: string;
      o2flowPlaceholder: string;
      o2devicePlaceholder: string;
    };
    avpuLabels: Record<string, string>;
    newsTotal: string;
    riskLevels: Record<'Low' | 'Low–Medium' | 'Medium' | 'High', string>;
    responses: Record<string, string>;
  };
  step9: {
    title: string;
    subtitle: string;
    entryNum: (n: number) => string;
    carePlanEntryTitle: (n: number) => string;
    fourStepBadge: string;
    customTitlePlaceholder: string;
    keyPoints: string;
    addBullet: string;
    bulletPlaceholder: string;
    descriptionLabel: string;
    customNotePlaceholder: string;
    addMoreEntry: string;
    sections: Record<
      'diagnosis' | 'goals' | 'interventions' | 'evaluation',
      { title: string; bulletPlaceholder: string; notePlaceholder: string }
    >;
  };
  summary: {
    stepLabel: string;
    completedHeading: string;
    storedLocallyFor: (name: string) => string;
    print: string;
    editCarePlan: string;
    startNewPatient: string;
    downloadPdf: string;
    generatingPdf: string;
    pdfErrorFallback: string;
    officialBanner: string;
    formTitle: string;
    recordId: string;
    completed: string;
    studentNurseDetails: string;
    patientDetails: string;
    assessmentDate: string;
    ageGender: string;
    blood: string;
    ward: string;
    admission: string;
    sec1Title: string;
    sec2Title: string;
    handHygieneLabel: string;
    confirmed: string;
    notMarked: string;
    arrivalNotes: string;
    chiefComplaintShort: string;
    socratesHeader: string;
    keyCol: string;
    itemCol: string;
    recordedFindingCol: string;
    extraClinicalNotes: string;
    sec3Title: string;
    otherPmhNote: string;
    familyDetails: string;
    vaccineCol: string;
    sec4Title: string;
    sec5Title: string;
    extraFindingsNotes: string;
    sec6Title: string;
    gcsCardTitle: string;
    totalGcsScore: string;
    painCardTitle: string;
    numericalRating: string;
    wongBakerScale: string;
    faceLabel: (score: number, label: string) => string;
    sec7Title: string;
    mrsLabel: string;
    mrsScoreValue: (score: number, label: string) => string;
    edemaGradeLabel: string;
    noPittingEdema: string;
    edemaLocationLabel: string;
    sec8Title: string;
    physParameterCol: string;
    recordedRangeCol: string;
    supplementalO2Details: string;
    flowRate: string;
    device: string;
    clinicalRiskLabel: (risk: string) => string;
    sec9Title: string;
    footerSystemTitle: string;
    footerUniversitySub: string;
    footerDevName: string;
    footerDevSub: string;
    footerQuote: string;
    footerFacebook: string;
  };
  developerFooter: {
    developedByLine: string;
    contactTrigger: string;
    modalTitle: string;
    name: string;
    role: string;
    facebookLabel: string;
  };
}

export const MEDICAL_TRANSLATIONS: Record<AppLang, MedicalTranslations> = {
  en: {
    common: {
      university: 'University of Raparin',
      college: 'College of Nursing',
      adultClinic: 'Second Stage Nursing Medical Form',
      subtitleStage: 'Patient Health Information & Systematic Clinical Assessment',
      stepOf: (step, total) => `Step ${step} of ${total}`,
      back: 'Back',
      saveNext: 'Save & Next',
      saveComplete: 'Save & Complete Assessment ✓',
      saving: 'Saving...',
      savedRecords: (count) => `Saved Records (${count})`,
      savedShort: (count) => `Saved (${count})`,
      newPatientDraft: 'New Patient Draft',
      newPatient: 'New Patient',
      activePatientDraft: 'Active Patient Draft',
      yes: 'Yes',
      no: 'No',
      unknown: 'Unknown',
      unkShort: 'Unk.',
      none: 'None',
      optional: '(Optional)',
      remove: 'Remove',
      cancel: 'Cancel',
      clearReset: 'Clear & Reset',
      open: 'Open',
      close: 'Close',
      notAppliedNA: 'Not applied (N/A)',
      na: 'N/A',
      details: 'Details',
      status: 'Status',
      item: 'Item',
      score: 'Score',
      mark: 'Mark',
      notes: 'Notes',
      yrs: 'yrs',
    },
    steps: {
      1: { shortTitle: 'Case Setup', headerLabel: 'Case Setup' },
      2: { shortTitle: 'Demographics & SOCRATES', headerLabel: 'History Taking Template' },
      3: { shortTitle: 'Medical & Drug History', headerLabel: 'Medical & Drug History' },
      4: { shortTitle: 'Social, Vaccines & Vitals', headerLabel: 'Social, Immunization & Vitals' },
      5: { shortTitle: 'Systems Enquiry', headerLabel: 'Systems Enquiry' },
      6: { shortTitle: 'GCS & Pain Scales', headerLabel: 'GCS & Pain Assessment' },
      7: { shortTitle: 'mRS & Edema Chart', headerLabel: 'Functional Status & Edema' },
      8: { shortTitle: 'NEWS2 Chart', headerLabel: 'NEWS2 Scoring & Observation Chart' },
      9: { shortTitle: 'Nursing Care Plan', headerLabel: 'Nursing Student Care Plan' },
    },
    stepLocks: {
      step1: 'Enter Supervisor, Student Name, and Date in Step 1 first',
      step2: 'Complete required fields in Step 2 (History Taking Template) first',
      step3: 'Complete Psychiatric History in Step 3 (Medical & Drug History) first',
    },
    validation: {
      step1Banner: 'All three fields (Supervisor, Student Name, and Date) are required before continuing.',
      step1Footer: 'Enter Supervisor, Student Name, and Date to continue.',
      step1InvalidStudent: 'Invalid student name. Please enter your full registered name.',
      supervisorRequired: 'Supervisor name is required.',
      studentRequired: 'Student name is required.',
      dateRequired: 'Assessment date is required.',
      step2Banner:
        'Please fill in all required Patient Demographics, Admission Information, and Chief Complaint fields before continuing. (Mode of Arrival, Arrival Notes, and History of Presenting Complaint are optional.)',
      step2Footer: 'Complete all required demographics, admission, and chief complaint fields to continue.',
      step3Banner: 'Please complete Psychiatric History before continuing (select applicable conditions or None).',
      step3Footer: 'Please complete Psychiatric History to continue.',
      patientNameRequired: 'Patient name is required.',
      genderRequired: 'Gender is required.',
      ageRequired: 'Age is required.',
      maritalRequired: 'Marital status is required.',
      educationRequired: 'Education level is required.',
      occupationRequired: 'Occupation is required.',
      residenceRequired: 'Residence is required.',
      bloodGroupRequired: 'Blood group is required.',
      admissionDateRequired: 'Admission date is required.',
      wardRequired: 'Hospital ward is required.',
      physicianRequired: 'Admitting physician is required.',
      chiefComplaintRequired: 'History of chief complaint & duration is required.',
      psychRequired: 'Psychiatric history is required (choose a condition or select None).',
    },
    savedModal: {
      title: 'Saved Patient Assessments',
      subtitle: 'Stored locally in browser storage',
      empty: 'No completed assessments saved yet. Complete Step 9 to save a patient record.',
      unnamedPatient: 'Unnamed Patient',
      studentLabel: 'Student',
      deleteLabel: 'Delete saved assessment',
    },
    step1: {
      medicalSiteNotice: 'Medical Clinical Platform — For Taking Patient Information & History',
      sectionsTitle: 'Assessment Sections',
      workflowItems: [
        'Medical Check Up',
        'Introduction (WIIPP)',
        'History of Presenting Illness',
        'Past Medical History',
        'Drug History',
        'Family History',
      ],
      caseDetailsTitle: 'Case & Student Details',
      caseDetailsDesc: 'Enter supervisor, student name, and date before starting assessment',
      supervisor: 'Supervisor',
      supervisorPlaceholder: 'Dr. Name',
      studentName: 'Student Name',
      studentPlaceholder: 'Enter full name',
      date: 'Date',
      knownCase: 'Known Case',
      knownCasePlaceholder: 'e.g., Known case of HTN, DM (optional)',
      resetDialogTitle: 'New Patient',
      resetDialogBody: 'Start a new patient? This will clear all current entries.',
    },
    step2: {
      hygieneReminder: 'Wash your hands. Introduce yourself, and ask permission to take a history.',
      demographicsTitle: 'Patient Demographics',
      patientName: 'Patient Name',
      patientNamePlaceholder: 'Enter patient full name',
      gender: 'Gender',
      male: 'male',
      female: 'female',
      age: 'Age',
      maritalStatus: 'Marital Status',
      maritalOptions: {
        Single: 'Single',
        Married: 'Married',
        Divorced: 'Divorced',
        Widowed: 'Widowed',
      },
      educationLevel: 'Education Level',
      educationOptions: {
        '': 'Select',
        none: 'No formal',
        primary: 'Primary',
        secondary: 'Secondary',
        diploma: 'Diploma',
        bachelor: "Bachelor's",
        postgrad: 'Postgraduate',
      },
      occupation: 'Occupation',
      occupationPlaceholder: 'e.g., Teacher',
      residence: 'Residence',
      residencePlaceholder: 'City / District (e.g., Ranya, Sulaymaniyah)',
      bloodGroup: 'Blood Group',
      admissionTitle: 'Admission Information',
      admissionDate: 'Date of Admission',
      hospitalWard: 'Hospital Ward',
      hospitalWardPlaceholder: 'e.g., Medical B',
      admittingPhysician: 'Admitting Physician',
      admittingPhysicianPlaceholder: 'Dr. Name',
      modeOfArrival: 'Mode of Arrival',
      arrivalModes: {
        'Walk-in': 'Walk-in',
        Family: 'Family',
        Ambulance: 'Ambulance',
      },
      arrivalNotesPlaceholder: 'Optional arrival notes (e.g., wheelchair, referred)',
      chiefComplaintLabel: 'History of Chief Complaint & Duration',
      chiefComplaintPlaceholder: "Summarize primary complaint and duration in patient's own words...",
      socratesTitle: 'History of Presenting Complaint',
      socratesBadge: 'Mnemonic: SOCRATES',
      socratesFields: {
        site: { label: 'Site', placeholder: 'Site — Where is the symptom?' },
        onset: { label: 'Onset', placeholder: 'Onset — Sudden or gradual?' },
        character: { label: 'Character', placeholder: 'Character — Sharp, dull, aching?' },
        radiation: { label: 'Radiation', placeholder: 'Radiation — Does it spread?' },
        associations: { label: 'Associations', placeholder: 'Associations — Nausea, fever, etc.' },
        time: { label: 'Time course', placeholder: 'Time course — Pattern over time' },
        exacerbating: { label: 'Exacerbating factors', placeholder: 'Exacerbating — What worsens it?' },
        relieving: { label: 'Relieving factors', placeholder: 'Relieving — What eases it?' },
      },
      severity: 'Severity',
      extraNotePlaceholder: 'Additional clinical note...',
      addExtraNote: 'Add extra bullet / note',
    },
    step3: {
      pmhTitle: 'Past Medical History',
      pmhBadge: 'Mnemonic: JAM THREADS',
      pmhConditions: {
        Jaundice: 'Jaundice',
        Anemia: 'Anemia',
        MI: 'MI',
        TB: 'TB',
        HTN: 'HTN',
        'Rheumatic fever': 'Rheumatic fever',
        Epilepsy: 'Epilepsy',
        'Asthma & COPD': 'Asthma & COPD',
        'D.M': 'D.M',
        Stroke: 'Stroke',
      },
      pmhExtraPlaceholder: 'Other chronic condition or note...',
      addExtraNote: 'Add extra note / condition',
      surgicalTitle: 'Surgical & Hospitalization',
      pshLabel: 'Past Surgical History (PSH)',
      pshPlaceholder: 'List previous surgeries, procedures, and year (e.g., Appendectomy – 2019)...',
      hospTitle: 'Hospitalization History',
      when: 'When',
      whenPlaceholder: 'Month / Year',
      reason: 'Reason',
      reasonPlaceholder: 'Diagnosis or reason',
      addHosp: 'Add another hospitalization',
      psychTitle: 'Psychiatric History',
      psychSubtitle: 'Mental health condition (select at least one or None)',
      psychConditions: {
        None: 'None',
        Depression: 'Depression',
        'Bipolar disorder': 'Bipolar disorder',
        Schizophrenia: 'Schizophrenia',
        Anxiety: 'Anxiety',
        'Substance use': 'Substance use',
      },
      familyHistory: 'Family History',
      familyPlaceholder: 'Specify hereditary or family conditions (e.g., Diabetes in father, HTN in mother)...',
      allergyHistory: 'Allergy History',
      safetyCheck: 'Safety Check',
      foodAllergy: 'Food Allergy',
      foodAllergyPlaceholder: 'e.g., Shellfish, Nuts, or None',
      drugAllergy: 'Drug Allergy',
      drugAllergyPlaceholder: 'e.g., Penicillin, NSAIDs, or NKDA',
      drugHistoryTitle: 'Drug History',
      medicationNum: (idx) => `Medication #${idx}`,
      drugName: 'Name of drug',
      drugNamePlaceholder: 'e.g., Lisinopril',
      drugGroup: 'Group',
      drugGroupPlaceholder: 'e.g., ACE Inhibitor',
      dosage: 'Dosage',
      dosagePlaceholder: 'e.g., 10 mg',
      frequency: 'Frequency',
      frequencyPlaceholder: 'e.g., Once daily',
      route: 'Route of administration',
      routeOptions: {
        Oral: 'Oral',
        'IV Infusion': 'IV Infusion',
        IM: 'IM',
        SC: 'SC',
        Other: 'Other',
      },
      drugNote: 'Description / Note',
      drugNotePlaceholder: 'e.g., After meals, adherence or clinical note...',
      addDrug: 'Add Another Drug',
    },
    step4: {
      socialTitle: 'Social History',
      smokingQ: 'Are you smoking?',
      smokingPlaceholder: 'Number of cigarettes / day',
      cigPerDayUnit: 'cig/day',
      vapes: 'Vapes',
      vapesPlaceholder: 'Optional frequency, nicotine strength, duration...',
      hookah: 'Hookah',
      hookahPlaceholder: 'Optional sessions per week, duration...',
      alcoholQ: 'Are you alcoholic?',
      alcoholPlaceholder: 'Optional type, quantity, frequency, duration...',
      illicitDrugs: 'Drug Use (History of illicit drug use)',
      illicitDrugsPlaceholder: 'Optional substance and duration...',
      immunizationTitle: 'Immunization History',
      vaccines: {
        influenza: 'Influenza vaccine (current season)',
        covid19: 'COVID-19 vaccine',
        dtap: 'DTaP / Tdap (Diphtheria, Tetanus, Pertussis)',
        mmr: 'MMR (Measles, Mumps, Rubella)',
        hepB: 'Hepatitis B (Hep B)',
        hepA: 'Hepatitis A (Hep A)',
        pneumococcal: 'PCV13 / PPSV23 (Pneumococcal vaccines)',
        varicella: 'Varicella (Chickenpox)',
      },
      vitalsTitle: 'Vital Signs',
      bp: 'BP',
      pr: 'PR',
      temp: 'T',
      spo2: 'SpO2',
      rr: 'RR',
    },
    step5: {
      title: 'Systems Enquiry',
      systems: {
        cardiovascular: {
          title: 'CARDIOVASCULAR',
          items: {
            'Chest pain': 'Chest pain',
            Palpitations: 'Palpitations',
            SOB: 'SOB',
            Orthopnoea: 'Orthopnoea',
            PND: 'PND',
            Cyanosis: 'Cyanosis',
            Oedema: 'Oedema',
            Fatigue: 'Fatigue',
          },
        },
        respiratory: {
          title: 'RESPIRATORY',
          items: {
            SOB: 'SOB',
            Cough: 'Cough',
            'Sputum production': 'Sputum production',
            'Chest pain': 'Chest pain',
            Haemoptysis: 'Haemoptysis',
            Wheeze: 'Wheeze',
          },
        },
        gastrointestinal: {
          title: 'GASTROINTESTINAL',
          items: {
            'Abdominal pain': 'Abdominal pain',
            'Diarrhoea / Constipation': 'Diarrhoea / Constipation',
            'Dyspepsia / heartburn': 'Dyspepsia / heartburn',
            Dysphagia: 'Dysphagia',
            'Haematemesis / melaena': 'Haematemesis / melaena',
            'Rectal bleeding': 'Rectal bleeding',
            Jaundice: 'Jaundice',
          },
        },
        genitourinary: {
          title: 'GENITOURINARY',
          items: {
            Haematuria: 'Haematuria',
            Dysuria: 'Dysuria',
            'Increased freq micturition': 'Increased freq micturition',
            Nocturia: 'Nocturia',
            'Hesitancy / dribbling': 'Hesitancy / dribbling',
            Polyuria: 'Polyuria',
            'Vaginal discharge': 'Vaginal discharge',
            'Intermenstrual bleeding': 'Intermenstrual bleeding',
            'Menstrual cycle': 'Menstrual cycle',
          },
        },
        neurological: {
          title: 'NEUROLOGICAL',
          items: {
            Headache: 'Headache',
            Dizziness: 'Dizziness',
            'Visual disturbance / diplopia': 'Visual disturbance / diplopia',
            'Speech disturbance': 'Speech disturbance',
            'Hearing disturbance': 'Hearing disturbance',
            Weakness: 'Weakness',
            Paraesthesia: 'Paraesthesia',
            Numbness: 'Numbness',
            Cramps: 'Cramps',
          },
        },
        locomotor: {
          title: 'LOCOMOTOR',
          items: {
            Falls: 'Falls',
            Arthralgia: 'Arthralgia',
            'Joint stiffness': 'Joint stiffness',
            Rashes: 'Rashes',
            Mobility: 'Mobility',
            'Functional deficit': 'Functional deficit',
          },
        },
        head: {
          title: 'HEAD ABNORMALITY',
          items: {
            Hydrocephalus: 'Hydrocephalus',
            'Enlarged nose/lips': 'Enlarged nose/lips',
            'Moon face': 'Moon face',
            'Facial plethora': 'Facial plethora',
            Asymmetric: 'Asymmetric',
            Lesions: 'Lesions',
          },
        },
        mouth: {
          title: 'MOUTH & ORAL CAVITY',
          items: {
            Stomatitis: 'Stomatitis',
            Cyanosis: 'Cyanosis',
            'Herpes Simplex Labialis': 'Herpes Simplex Labialis',
            'Fordyce Spots': 'Fordyce Spots',
            Petechiae: 'Petechiae',
            'Gingival Hyperplasia': 'Gingival Hyperplasia',
          },
        },
        nose: {
          title: 'NOSE',
          items: {
            'Saddle Nose Deformity': 'Saddle Nose Deformity',
            'Fracture/Deviation': 'Fracture/Deviation',
            Epistaxis: 'Epistaxis',
            Rhinitis: 'Rhinitis',
            'Purulent Discharge': 'Purulent Discharge',
          },
        },
      },
      extraPlaceholder: 'Additional systems enquiry findings...',
      addExtraNote: 'Add extra note',
    },
    step6: {
      gcsTitle: 'Glasgow Coma Scale',
      eyeTitle: 'EYE OPENING',
      verbalTitle: 'VERBAL RESPONSE',
      motorTitle: 'MOTOR RESPONSE',
      maxLabel: (n) => `Max ${n}`,
      eyeOptions: {
        4: 'Spontaneous',
        3: 'To voice',
        2: 'To pain',
        1: 'None',
      },
      verbalOptions: {
        5: 'Oriented',
        4: 'Confused',
        3: 'Inappropriate',
        2: 'Incomprehensible sounds',
        1: 'None',
      },
      motorOptions: {
        6: 'Obeys commands',
        5: 'Localizes pain',
        4: 'Withdrawal',
        3: 'Flexion',
        2: 'Extension',
        1: 'None',
      },
      painTitle: 'Pain Assessment',
      scoreBadge: (s) => `Score: ${s} / 10`,
      numericalScale: 'Numerical Rating Scale (0–10)',
      pain0: '0 • No pain',
      pain5: '5 • Moderate',
      pain10: '10 • Worst',
      wongBakerTitle: 'Wong-Baker FACES Pain Rating Scale',
      faces: {
        0: 'NO HURT',
        2: 'HURTS LITTLE BIT',
        4: 'HURTS LITTLE MORE',
        6: 'HURTS EVEN MORE',
        8: 'HURTS WHOLE LOT',
        10: 'HURTS WORST',
      },
    },
    step7: {
      mrsTitle: 'Modified Rankin Scale (mRS)',
      mrsOptions: {
        0: 'No symptoms',
        1: 'Nonsignificant disability',
        2: 'Slight disability',
        3: 'Moderate disability',
        4: 'Moderately severe disability',
        5: 'Severe disability',
        6: 'Dead',
      },
      edemaTitle: 'Edema Measurement Chart',
      noEdema: 'No Edema',
      gradeCol: 'Grade',
      depthCol: 'Depth',
      reboundCol: 'Rebound Time',
      edemaGrades: {
        '1': { title: 'Grade 1', depth: '≤ 2 mm indentation', rebound: 'Disappears immediately' },
        '2': { title: 'Grade 2', depth: '2–4 mm indentation', rebound: 'Lasts 10–15 seconds' },
        '3': { title: 'Grade 3', depth: '4–6 mm indentation', rebound: 'More than 1 minute' },
        '4': { title: 'Grade 4', depth: '6–8 mm indentation', rebound: 'Up to 2–5 minutes' },
      },
      edemaLocationPlaceholder: 'Location & note (e.g., bilateral pedal, ankle)...',
      addLocationNote: 'Add location / note',
    },
    step8: {
      chart1Title: 'Chart 1: The NEWS Scoring System',
      readOnlyRef: 'Read-Only Reference',
      physParamScoring: 'Physiological Parameter Scoring',
      swipeTable: 'Swipe table →',
      physParamCol: 'Physiological parameter',
      scoreCol: 'Score',
      chart1Rows: {
        rr: 'Respiration rate (per minute)',
        spo2_1: 'SpO2 Scale 1 (%)',
        spo2_2: 'SpO2 Scale 2 (%)',
        airO2: 'Air or oxygen?',
        sbp: 'Systolic blood pressure (mmHg)',
        pulse: 'Pulse (per minute)',
        consciousness: 'Consciousness',
        temp: 'Temperature (°C)',
        oxygen: 'Oxygen',
        air: 'Air',
        alert: 'Alert',
        scale2Air: '88–92 / ≥93 on air',
        scale2O2_1: '93–94 on oxygen',
        scale2O2_2: '95–96 on oxygen',
        scale2O2_3: '≥97 on oxygen',
      },
      riskTableTitle: 'NEW Score Clinical Risk & Response',
      newScoreCol: 'NEW score',
      clinicalRiskCol: 'Clinical risk',
      responseCol: 'Response',
      agg04: 'Aggregate score 0–4',
      redScore: 'Red score (Score of 3 in any individual parameter)',
      agg56: 'Aggregate score 5–6',
      agg7Plus: 'Aggregate score 7 or more',
      chart3Title: 'Chart 3: NEWS2 Observation Chart',
      riskSuffix: 'Risk',
      fullName: 'FULL NAME',
      fullNamePlaceholder: 'Enter patient full name',
      dob: 'DATE OF BIRTH',
      dateOfAdmission: 'DATE OF ADMISSION',
      obsDate: 'OBSERVATION DATE',
      obsTime: 'OBSERVATION TIME',
      rangeValueCol: 'Range / Value',
      sections: {
        rr: 'Respirations (breaths/min)',
        air: 'Air or oxygen?',
        bp: 'C — Blood Pressure (Systolic, mmHg)',
        pulse: 'C — Pulse (beats/min)',
        avpu: 'D — Consciousness',
        temp: 'E — Temperature (°C)',
      },
      airRows: {
        air: 'A = Air',
        o2flow: 'O2 L/min',
        o2device: 'Device',
        o2flowPlaceholder: 'e.g., 4 L/min',
        o2devicePlaceholder: 'e.g., Nasal cannula',
      },
      avpuLabels: {
        Alert: 'Alert',
        Confusion: 'Confusion',
        V: 'V',
        P: 'P',
        U: 'U',
      },
      newsTotal: 'NEWS TOTAL',
      riskLevels: {
        Low: 'Low',
        'Low–Medium': 'Low–Medium',
        Medium: 'Medium',
        High: 'High',
      },
      responses: {
        'Ward-based response': 'Ward-based response',
        'Urgent ward-based response': 'Urgent ward-based response',
        'Key threshold for urgent response': 'Key threshold for urgent response',
        'Urgent or emergency response': 'Urgent or emergency response',
      },
    },
    step9: {
      title: 'Nursing Student Care Plan',
      subtitle: 'University of Raparin — College of Nursing',
      entryNum: (n) => `Entry #${n}`,
      carePlanEntryTitle: (n) => `Care Plan Entry #${n}`,
      fourStepBadge: '4-Step Plan',
      customTitlePlaceholder: 'Enter your own title (e.g., Patient Education, Discharge Plan)...',
      keyPoints: 'Key Points',
      addBullet: 'Add Bullet',
      bulletPlaceholder: 'Add care plan point...',
      descriptionLabel: 'Description / Clinical Note',
      customNotePlaceholder: 'Write detailed clinical note for this entry...',
      addMoreEntry: 'Add More Care Plan Entry',
      sections: {
        diagnosis: {
          title: '1. Nursing Diagnosis',
          bulletPlaceholder: 'e.g., Kidney pain, Headache, Weakness...',
          notePlaceholder: 'Write detailed nursing diagnosis note...',
        },
        goals: {
          title: '2. Goals and Outcome',
          bulletPlaceholder: 'e.g., Relieve kidney pain, CBC lab check...',
          notePlaceholder: 'Write expected goals & outcome details...',
        },
        interventions: {
          title: '3. Nursing Interventions',
          bulletPlaceholder: 'e.g., Administer IV infusion medication...',
          notePlaceholder: 'Write intervention details...',
        },
        evaluation: {
          title: '4. Outcome Evaluation',
          bulletPlaceholder: 'e.g., Kidney pain relieved, Temperature low...',
          notePlaceholder: 'Write evaluation summary...',
        },
      },
    },
    summary: {
      stepLabel: 'Step 10 • Final Summary & PDF Export',
      completedHeading: 'Assessment Saved & Completed',
      storedLocallyFor: (name) => `Stored locally for ${name}`,
      print: 'Print',
      editCarePlan: '← Edit Care Plan',
      startNewPatient: 'Start New Patient',
      downloadPdf: 'Download PDF',
      generatingPdf: 'Generating PDF...',
      pdfErrorFallback: 'Unable to generate PDF. Use Print as fallback.',
      officialBanner: 'University of Raparin — College of Nursing | Patient Information & Clinical Assessment',
      formTitle: 'Second Stage Nursing Medical Form',
      recordId: 'Record ID',
      completed: 'Completed',
      studentNurseDetails: 'Student / Nurse Details',
      patientDetails: 'Patient Details',
      assessmentDate: 'Assessment Date',
      ageGender: 'Age / Gender',
      blood: 'Blood',
      ward: 'Ward',
      admission: 'Admission',
      sec1Title: 'Student & Case Information',
      sec2Title: 'Patient Demographics, Admission Information & SOCRATES',
      handHygieneLabel: 'Hand Hygiene & Permission',
      confirmed: 'Confirmed',
      notMarked: 'Not marked',
      arrivalNotes: 'Arrival Notes',
      chiefComplaintShort: 'Chief Complaint & Duration',
      socratesHeader: 'History of Presenting Complaint (SOCRATES — All 9 Items)',
      keyCol: 'Key',
      itemCol: 'Item',
      recordedFindingCol: 'Recorded Finding',
      extraClinicalNotes: 'Extra Clinical Notes',
      sec3Title: 'Medical, Psychiatric, Allergy & Drug History',
      otherPmhNote: 'Other PMH / Note',
      familyDetails: 'Family Details',
      vaccineCol: 'Vaccine',
      sec4Title: 'Social History, Immunization History & Vital Signs',
      sec5Title: 'Systems Enquiry (All 9 Systems)',
      extraFindingsNotes: 'Extra Findings / Notes:',
      sec6Title: 'Glasgow Coma Scale (GCS) & Pain Assessment',
      gcsCardTitle: 'Glasgow Coma Scale',
      totalGcsScore: 'Total GCS Score',
      painCardTitle: 'Pain Score (Numerical & Wong-Baker)',
      numericalRating: 'Numerical Rating (0–10)',
      wongBakerScale: 'Wong-Baker Scale',
      faceLabel: (score, label) => `Face ${score} — ${label}`,
      sec7Title: 'Functional Status (mRS) & Edema Assessment',
      mrsLabel: 'Modified Rankin Scale (mRS)',
      mrsScoreValue: (score, label) => `Score ${score} — ${label}`,
      edemaGradeLabel: 'Edema Grade',
      noPittingEdema: 'None (No pitting edema)',
      edemaLocationLabel: 'Edema Location',
      sec8Title: 'NEWS2 Observation Chart',
      physParameterCol: 'Physiological Parameter',
      recordedRangeCol: 'Recorded Range / Value',
      supplementalO2Details: 'Supplemental O2 Details',
      flowRate: 'Flow Rate',
      device: 'Device',
      clinicalRiskLabel: (risk) => `${risk} Clinical Risk`,
      sec9Title: 'Nursing Student Care Plan',
      footerSystemTitle: 'Adult Clinic Digital Assessment System',
      footerUniversitySub: 'Built for University of Raparin — College of Nursing',
      footerDevName: 'Developed by AB EMAAN',
      footerDevSub: 'Software Engineering Student • College of Engineering',
      footerQuote: 'Built with faith, crafted with precision, in service of healing.',
      footerFacebook: 'Facebook: Ab Emaan',
    },
    developerFooter: {
      developedByLine: 'Developed by Ab Emaan · College of Engineering',
      contactTrigger: 'Developer Contact',
      modalTitle: 'Developer Info',
      name: 'Ab Emaan',
      role: 'Software Engineering Student • College of Engineering',
      facebookLabel: 'Facebook — Ab Emaan',
    },
  },
  ku: {
    common: {
      university: 'زانکۆی ڕاپەڕین',
      college: 'کۆلێژی پەرستاری',
      adultClinic: 'فۆڕمی پزیشکی پەرستاری قۆناغی دووەم',
      subtitleStage: 'تۆمارکردنی زانیاری تەندروستی نەخۆش و هەڵسەنگاندنی کلینیکی',
      stepOf: (step, total) => `هەنگاوی ${step} لە ${total}`,
      back: 'گەڕانەوە',
      saveNext: 'پاشەکەوتکردن و دواتر',
      saveComplete: 'پاشەکەوتکردن و تەواوکردن ✓',
      saving: 'پاشەکەوت دەکرێت...',
      savedRecords: (count) => `تۆمارە پاشەکەوتکراوەکان (${count})`,
      savedShort: (count) => `پاشەکەوتکراو (${count})`,
      newPatientDraft: 'نەخۆشێکی نوێ',
      newPatient: 'نەخۆشی نوێ',
      activePatientDraft: 'ڕەشنووسی نەخۆشی ئێستا',
      yes: 'بەڵێ',
      no: 'نەخێر',
      unknown: 'نەزانراو',
      unkShort: 'نەزانراو',
      none: 'هیچیان',
      optional: '(ئارەزوومەندانە)',
      remove: 'سڕینەوە',
      cancel: 'پاشگەزبوونەوە',
      clearReset: 'سڕینەوە و ڕێستکردن',
      open: 'کردنەوە',
      close: 'داخستن',
      notAppliedNA: 'بەکارنەهێنراو (N/A)',
      na: 'N/A',
      details: 'وردەکاری',
      status: 'دۆخ',
      item: 'بڕگە',
      score: 'خاڵ',
      mark: 'دیاریکردن',
      notes: 'تێبینی',
      yrs: 'ساڵ',
    },
    steps: {
      1: { shortTitle: 'زانیاری سەرەتایی', headerLabel: 'ئامادەکردنی کەیس' },
      2: { shortTitle: 'زانیاری نەخۆش و SOCRATES', headerLabel: 'فۆڕمی وەرگرتنی مێژووی نەخۆش' },
      3: { shortTitle: 'مێژووی پزیشکی و دەرمان', headerLabel: 'مێژووی پزیشکی و دەرمان' },
      4: { shortTitle: 'کۆمەڵایەتی، کوتان و نیشانە زیندەییەکان', headerLabel: 'مێژووی کۆمەڵایەتی، کوتان و نیشانە زیندەییەکان' },
      5: { shortTitle: 'پشکنینی کۆئەندامەکان', headerLabel: 'پشکنینی کۆئەندامەکان' },
      6: { shortTitle: 'پێوەری گلاسکۆ و ئازار', headerLabel: 'هەڵسەنگاندنی گلاسکۆ و ئازار' },
      7: { shortTitle: 'پێوەری رانکن و ئاوسان', headerLabel: 'دۆخی کارکردن و ئاوسان' },
      8: { shortTitle: 'خشتەی NEWS2', headerLabel: 'سیستەمی خاڵبەندی و چاودێری NEWS2' },
      9: { shortTitle: 'پلانی چاودێری پەرستاری', headerLabel: 'پلانی چاودێری قوتابی پەرستاری' },
    },
    stepLocks: {
      step1: 'سەرەتا سەرپەرشتیار، ناوی قوتابی و بەروار لە هەنگاوی ١ تۆمار بکە',
      step2: 'سەرەتا خانە پێویستەکانی هەنگاوی ٢ (زانیاری نەخۆش و سکاڵای سەرەکی) تەواو بکە',
      step3: 'سەرەتا دۆخی دەروونی لە هەنگاوی ٣ هەڵبژێرە',
    },
    validation: {
      step1Banner: 'پێش بەردەوامبوون پێویستە هەر سێ خانەکە (سەرپەرشتیار، ناوی قوتابی و بەروار) پڕ بکرێنەوە.',
      step1Footer: 'تکایە سەرپەرشتیار، ناوی قوتابی و بەروار بنووسە بۆ بەردەوامبوون.',
      step1InvalidStudent: 'ناوی قوتابی نادروستە. تکایە ناوی تەواوی تۆمارکراوت بنووسە.',
      supervisorRequired: 'ناوی سەرپەرشتیار پێویستە.',
      studentRequired: 'ناوی قوتابی پێویستە.',
      dateRequired: 'بەرواری هەڵسەنگاندن پێویستە.',
      step2Banner:
        'تکایە هەموو خانە پێویستەکانی زانیاری نەخۆش، خەواندن و سکاڵای سەرەکی پڕ بکەرەوە پێش بەردەوامبوون. (شێوازی گەیشتن، تێبینی و پرسیارەکانی SOCRATES ئارەزوومەندانەن.)',
      step2Footer: 'هەموو خانە پێویستەکانی زانیاری نەخۆش، خەواندن و سکاڵای سەرەکی پڕ بکەرەوە.',
      step3Banner: 'تکایە پێش بەردەوامبوون دۆخی دەروونی تەواو بکە (حەڵەتێک یان «هیچیان» هەڵبژێرە).',
      step3Footer: 'تکایە دۆخی دەروونی دیاری بکە بۆ بەردەوامبوون.',
      patientNameRequired: 'ناوی نەخۆش پێویستە.',
      genderRequired: 'ڕەگەز پێویستە.',
      ageRequired: 'تەمەن پێویستە.',
      maritalRequired: 'باری خێزانی پێویستە.',
      educationRequired: 'ئاستی خوێندن پێویستە.',
      occupationRequired: 'پیشە پێویستە.',
      residenceRequired: 'شوێنی نیشتەجێبوون پێویستە.',
      bloodGroupRequired: 'گروپی خوێن پێویستە.',
      admissionDateRequired: 'بەرواری خەواندن پێویستە.',
      wardRequired: 'قاوشی نەخۆشخانە پێویستە.',
      physicianRequired: 'پزیشکی خەوێنەر پێویستە.',
      chiefComplaintRequired: 'سکاڵای سەرەکی و ماوەکەی پێویستە.',
      psychRequired: 'دۆخی دەروونی پێویستە (بژاردەیەک یان «هیچیان» هەڵبژێرە).',
    },
    savedModal: {
      title: 'هەڵسەنگاندنە پاشەکەوتکراوەکان',
      subtitle: 'لە بیرگەی وێبگەڕدا پاشەکەوت کراون',
      empty: 'هێشتا هیچ هەڵسەنگاندنێکی تەواوکراو پاشەکەوت نەکراوە. هەنگاوی ٩ تەواو بکە بۆ پاشەکەوتکردن.',
      unnamedPatient: 'نەخۆشی بێناو',
      studentLabel: 'قوتابی',
      deleteLabel: 'سڕینەوەی هەڵسەنگاندنی پاشەکەوتکراو',
    },
    step1: {
      medicalSiteNotice: 'ماڵپەڕی پزیشکی — بۆ وەرگرتن و تۆمارکردنی زانیاری نەخۆش',
      sectionsTitle: 'بەشەکانی هەڵسەنگاندن',
      workflowItems: [
        'پشکنینی پزیشکی',
        'خۆناساندن (WIIPP)',
        'مێژووی نەخۆشیی ئێستا',
        'مێژووی پزیشکیی پێشوو',
        'مێژووی دەرمان',
        'مێژووی خێزانی',
      ],
      caseDetailsTitle: 'زانیاری کەیس و قوتابی',
      caseDetailsDesc: 'پێش دەستپێکردنی هەڵسەنگاندن ناوی سەرپەرشتیار، قوتابی و بەروار بنووسە',
      supervisor: 'سەرپەرشتیار',
      supervisorPlaceholder: 'ناوی دکتۆر / مامۆستا',
      studentName: 'ناوی قوتابی',
      studentPlaceholder: 'ناوی تەواو بنووسە',
      date: 'بەروار',
      knownCase: 'نەخۆشیی ناسراوی پێشوو (Known Case)',
      knownCasePlaceholder: 'بۆ نموونە: نەخۆشی پەستانی خوێن و شەکرە (ئارەزوومەندانە)',
      resetDialogTitle: 'نەخۆشێکی نوێ',
      resetDialogBody: 'دەتەوێت نەخۆشێکی نوێ دەست پێ بکەیت؟ ئەمە هەموو زانیارییە تۆمارکراوەکانی ئێستا دەسڕێتەوە.',
    },
    step2: {
      hygieneReminder: 'دەستەکانت بشۆ، خۆت بناسێنە و مۆڵەت وەربگرە',
      demographicsTitle: 'زانیاری نەخۆش',
      patientName: 'ناوی نەخۆش',
      patientNamePlaceholder: 'ناوی تەواوی نەخۆش بنووسە',
      gender: 'ڕەگەز',
      male: 'نێر',
      female: 'مێ',
      age: 'تەمەن',
      maritalStatus: 'باری خێزانی',
      maritalOptions: {
        Single: 'سەڵت',
        Married: 'خێزاندار',
        Divorced: 'جیابووەوە',
        Widowed: 'بێوەژن / بێوەپیاو',
      },
      educationLevel: 'ئاستی خوێندن',
      educationOptions: {
        '': 'هەڵبژێرە',
        none: 'نەخوێندەوار',
        primary: 'سەرەتایی',
        secondary: 'ناوەندی / ئامادەیی',
        diploma: 'دبلۆم',
        bachelor: 'بەکالۆریۆس',
        postgrad: 'خوێندنی باڵا',
      },
      occupation: 'پیشە',
      occupationPlaceholder: 'بۆ نموونە: مامۆستا',
      residence: 'شوێنی نیشتەجێبوون',
      residencePlaceholder: 'شار / قەزا (بۆ نموونە: ڕانیە، سلێمانی)',
      bloodGroup: 'گروپی خوێن',
      admissionTitle: 'زانیاری خەواندن',
      admissionDate: 'بەرواری خەواندن',
      hospitalWard: 'قاوشی نەخۆشخانە',
      hospitalWardPlaceholder: 'بۆ نموونە: قاوشی هەناوی B',
      admittingPhysician: 'پزیشکی خەوێنەر',
      admittingPhysicianPlaceholder: 'ناوی دکتۆر',
      modeOfArrival: 'شێوازی گەیشتن',
      arrivalModes: {
        'Walk-in': 'بەپێ هاتووە',
        Family: 'لەگەڵ خێزان',
        Ambulance: 'ئەمبوڵانس',
      },
      arrivalNotesPlaceholder: 'تێبینی گەیشتن (بۆ نموونە: بە کورسی تایەدار، ڕەوانەکراو)',
      chiefComplaintLabel: 'سکاڵای سەرەکی و ماوەکەی',
      chiefComplaintPlaceholder: 'سکاڵای سەرەکی و ماوەکەی بە دەربڕینی نەخۆش بنووسە...',
      socratesTitle: 'شیکردنەوەی سکاڵای ئێستا',
      socratesBadge: 'پوختەی: SOCRATES',
      socratesFields: {
        site: { label: 'شوێن', placeholder: 'شوێن — نیشانە یان ئازارەکە لە کوێدایە؟' },
        onset: { label: 'دەستپێکردن', placeholder: 'دەستپێکردن — لەناکاو بوو یان وردە وردە؟' },
        character: { label: 'جۆر', placeholder: 'جۆر — تیژە، کزە، سووتێنەرە؟' },
        radiation: { label: 'بڵاوبوونەوە', placeholder: 'بڵاوبوونەوە — ئایا بۆ شوێنی تر بڵاو دەبێتەوە؟' },
        associations: { label: 'هاوەڵەکان', placeholder: 'هاوەڵەکان — دڵتێکەڵهاتن، تا، هتد' },
        time: { label: 'ماوە', placeholder: 'ماوە — بەردەوامی و گۆڕانکاری بە پێی کات' },
        exacerbating: { label: 'هۆکارە زیادکەرەکان', placeholder: 'هۆکارە زیادکەرەکان — چی خراپتری دەکات؟' },
        relieving: { label: 'هۆکارە کەمکەرەکان', placeholder: 'هۆکارە کەمکەرەکان — چی کەمی دەکاتەوە؟' },
      },
      severity: 'توندی',
      extraNotePlaceholder: 'تێبینییەکی کلینیکی تر...',
      addExtraNote: 'زیادکردنی خاڵ / تێبینی تر',
    },
    step3: {
      pmhTitle: 'مێژووی پزیشکی پێشوو',
      pmhBadge: 'پوختەی: JAM THREADS',
      pmhConditions: {
        Jaundice: 'زەردوویی (Jaundice)',
        Anemia: 'کەمخوێنی (Anemia)',
        MI: 'جەڵتەی دڵ (MI)',
        TB: 'سیل (TB)',
        HTN: 'بەرزی پەستانی خوێن (HTN)',
        'Rheumatic fever': 'تای ڕۆماتیزم',
        Epilepsy: 'پەرکەم (Epilepsy)',
        'Asthma & COPD': 'ڕەبۆ و COPD',
        'D.M': 'نەخۆشی شەکرە (D.M)',
        Stroke: 'جەڵتەی مێشک (Stroke)',
      },
      pmhExtraPlaceholder: 'نەخۆشیی درێژخایەنی تر یان تێبینی...',
      addExtraNote: 'زیادکردنی نەخۆشی یان تێبینی تر',
      surgicalTitle: 'نەشتەرگەری پێشوو و خەواندن',
      pshLabel: 'نەشتەرگەری پێشوو (PSH)',
      pshPlaceholder: 'نەشتەرگەرییەکانی پێشوو و ساڵەکەیان بنووسە (بۆ نموونە: ڕیخۆڵەکوێرە – ٢٠١٩)...',
      hospTitle: 'خەواندن لە نەخۆشخانە',
      when: 'کەی',
      whenPlaceholder: 'مانگ / ساڵ',
      reason: 'هۆکار',
      reasonPlaceholder: 'دەستنیشانکردن یان هۆکار',
      addHosp: 'زیادکردنی خەواندنێکی تر',
      psychTitle: 'دۆخی دەروونی',
      psychSubtitle: 'بارودۆخی دەروونی (لانیکەم دانەیەک یان «هیچیان» هەڵبژێرە)',
      psychConditions: {
        None: 'هیچیان',
        Depression: 'خەمۆکی',
        'Bipolar disorder': 'تێکچوونی دووجەمسەری',
        Schizophrenia: 'شیزۆفرینیا',
        Anxiety: 'دڵەڕاوکێ',
        'Substance use': 'بەکارهێنانی ماددە',
      },
      familyHistory: 'مێژووی خێزانی',
      familyPlaceholder: 'نەخۆشییە بۆماوەییەکانی خێزان بنووسە (بۆ نموونە: شەکرە لە باوکدا)...',
      allergyHistory: 'هەستیاری خۆراک و دەرمان',
      safetyCheck: 'پشکنینی سەلامەتی',
      foodAllergy: 'هەستیاری خۆراک',
      foodAllergyPlaceholder: 'بۆ نموونە: ماسی، چەرەزات، یان نییە',
      drugAllergy: 'هەستیاری دەرمان',
      drugAllergyPlaceholder: 'بۆ نموونە: پێنیسیلین، یان نییە',
      drugHistoryTitle: 'مێژووی دەرمان',
      medicationNum: (idx) => `دەرمانی ژمارە ${idx}`,
      drugName: 'ناوی دەرمان',
      drugNamePlaceholder: 'بۆ نموونە: Lisinopril',
      drugGroup: 'گرووپی دەرمان',
      drugGroupPlaceholder: 'بۆ نموونە: ACE Inhibitor',
      dosage: 'ژەم (Dosage)',
      dosagePlaceholder: 'بۆ نموونە: ١٠ ملگم',
      frequency: 'ژمارەی جارەکان',
      frequencyPlaceholder: 'بۆ نموونە: ڕۆژی یەک جار',
      route: 'ڕێگای پێدان',
      routeOptions: {
        Oral: 'لە ڕێگەی دەمەوە',
        'IV Infusion': 'دڵۆپاندنی خوێنهێنەر (IV)',
        IM: 'دەرزی ماسولکە (IM)',
        SC: 'ژێر پێست (SC)',
        Other: 'هی تر',
      },
      drugNote: 'ڕوونکردنەوە / تێبینی',
      drugNotePlaceholder: 'بۆ نموونە: دوای نان، پابەندبوون یان تێبینی تر...',
      addDrug: 'زیادکردنی دەرمانێکی تر',
    },
    step4: {
      socialTitle: 'مێژووی کۆمەڵایەتی',
      smokingQ: 'جگەرە دەکێشیت؟',
      smokingPlaceholder: 'ژمارەی جگەرە / ڕۆژ',
      cigPerDayUnit: 'جگەرە/ڕۆژ',
      vapes: 'ڤەیپ (جگەرەی ئەلیکترۆنی)',
      vapesPlaceholder: 'ڕێژە، خەستی نیکۆتین یان ماوە (ئارەزوومەندانە)...',
      hookah: 'نێرگەلە',
      hookahPlaceholder: 'ژمارەی جار لە هەفتەدا، ماوە (ئارەزوومەندانە)...',
      alcoholQ: 'مەی دەخۆیتەوە؟',
      alcoholPlaceholder: 'جۆر، بڕ، ڕێژە یان ماوە (ئارەزوومەندانە)...',
      illicitDrugs: 'بەکارهێنانی ماددە هۆشبەرەکان',
      illicitDrugsPlaceholder: 'جۆری ماددە و ماوەکەی (ئارەزوومەندانە)...',
      immunizationTitle: 'کوتانەکان',
      vaccines: {
        influenza: 'ڤاکسینی ئەنفلەوەنزا (وەرزی ئێستا)',
        covid19: 'ڤاکسینی کۆرۆنا (COVID-19)',
        dtap: 'ڤاکسینی DTaP / Tdap (دیفتیریا، تیتانۆس، کۆکەڕەشە)',
        mmr: 'ڤاکسینی MMR (سوورێژە، گوێرەپە، سوورێژەی ئەڵمانی)',
        hepB: 'ڤاکسینی هەوکردنی جگەری جۆری B (Hep B)',
        hepA: 'ڤاکسینی هەوکردنی جگەری جۆری A (Hep A)',
        pneumococcal: 'ڤاکسینی PCV13 / PPSV23 (هەوکردنی سییەکان)',
        varicella: 'ڤاکسینی دڕکەومێکوتە (Varicella)',
      },
      vitalsTitle: 'نیشانە زیندەییەکان',
      bp: 'پەستانی خوێن (BP)',
      pr: 'لێدانی دڵ (PR)',
      temp: 'پلەی گەرمی (T)',
      spo2: 'ئۆکسجینی خوێن (SpO2)',
      rr: 'هەناسەدان (RR)',
    },
    step5: {
      title: 'پشکنینی کۆئەندامەکان',
      systems: {
        cardiovascular: {
          title: 'کۆئەندامی دڵ و بۆری خوێن',
          items: {
            'Chest pain': 'ئازاری سنگ',
            Palpitations: 'دڵەکوتێ',
            SOB: 'هەناسەتەنگی (SOB)',
            Orthopnoea: 'هەناسەتەنگی لە کاتی پاڵکەوتندا',
            PND: 'هەناسەتەنگی شەوانە (PND)',
            Cyanosis: 'شینبوونەوە',
            Oedema: 'ئاوسان',
            Fatigue: 'شەکەتی و ماندووبوون',
          },
        },
        respiratory: {
          title: 'کۆئەندامی هەناسە',
          items: {
            SOB: 'هەناسەتەنگی (SOB)',
            Cough: 'کۆکە',
            'Sputum production': 'بەڵغەم',
            'Chest pain': 'ئازاری سنگ',
            Haemoptysis: 'کۆکەی خوێناوی',
            Wheeze: 'خیزەی سنگ',
          },
        },
        gastrointestinal: {
          title: 'کۆئەندامی هەرس',
          items: {
            'Abdominal pain': 'ئازاری سک',
            'Diarrhoea / Constipation': 'سکچوون / قەبزی',
            'Dyspepsia / heartburn': 'ترشەڵۆکی گەدە / دڵەکزە',
            Dysphagia: 'گرانی قوتدان',
            'Haematemesis / melaena': 'ڕشانەوەی خوێناوی / پیسایی ڕەش',
            'Rectal bleeding': 'خوێنبەربوونی کۆم',
            Jaundice: 'زەردوویی',
          },
        },
        genitourinary: {
          title: 'کۆئەندامی میز و زاوزێ',
          items: {
            Haematuria: 'خوێن لە میزدا',
            Dysuria: 'سووتانەوەی میز',
            'Increased freq micturition': 'زۆربوونی ژمارەی میزکردن',
            Nocturia: 'میزکردنی شەوانە',
            'Hesitancy / dribbling': 'دواکەوتن / دڵۆپەکردنی میز',
            Polyuria: 'زۆر میزکردن',
            'Vaginal discharge': 'دەردراوی زێ',
            'Intermenstrual bleeding': 'خوێنبەربوونی نێوان سووڕی مانگانە',
            'Menstrual cycle': 'تێکچوونی سووڕی مانگانە',
          },
        },
        neurological: {
          title: 'کۆئەندامی دەمار',
          items: {
            Headache: 'سەرئێشە',
            Dizziness: 'سەرگێژخواردن',
            'Visual disturbance / diplopia': 'تێکچوونی بینین / دووبینی',
            'Speech disturbance': 'تێکچوونی قسەکردن',
            'Hearing disturbance': 'تێکچوونی بیستن',
            Weakness: 'لاوازی',
            Paraesthesia: 'مێروولەکردن',
            Numbness: 'سڕبوون',
            Cramps: 'گرژبوونی ماسولکە',
          },
        },
        locomotor: {
          title: 'کۆئەندامی جووڵە و ئێسک',
          items: {
            Falls: 'کەوتن',
            Arthralgia: 'ئازاری جومگە',
            'Joint stiffness': 'ڕەقبوونی جومگە',
            Rashes: 'پەڵەی پێست',
            Mobility: 'کێشەی جووڵە',
            'Functional deficit': 'کەمبوونەوەی توانای جووڵە',
          },
        },
        head: {
          title: 'نائاسایی سەر',
          items: {
            Hydrocephalus: 'کۆبوونەوەی ئاو لە سەردا',
            'Enlarged nose/lips': 'گەورەبوونی لووت و لێو',
            'Moon face': 'دەموچاوی مانگی',
            'Facial plethora': 'سووربوونەوەی دەموچاو',
            Asymmetric: 'ناهاوسەنگی دەموچاو',
            Lesions: 'برین و پەڵە',
          },
        },
        mouth: {
          title: 'دەم و بۆشایی دەم',
          items: {
            Stomatitis: 'هەوکردنی دەم',
            Cyanosis: 'شینبوونەوە',
            'Herpes Simplex Labialis': 'تای لێو (Herpes)',
            'Fordyce Spots': 'خاڵەکانی فۆردایس',
            Petechiae: 'خاڵە خوێناوییە بچووکەکان',
            'Gingival Hyperplasia': 'ئەستووربوونی پووک',
          },
        },
        nose: {
          title: 'لووت',
          items: {
            'Saddle Nose Deformity': 'شێواوی زینی لووت',
            'Fracture/Deviation': 'شکان / خواربوونەوەی لووت',
            Epistaxis: 'خوێنبەربوونی لووت',
            Rhinitis: 'هەوکردنی لووت',
            'Purulent Discharge': 'دەردراوی چڵکن',
          },
        },
      },
      extraPlaceholder: 'دەرەنجامە زیادەکانی پشکنینی کۆئەندامەکان...',
      addExtraNote: 'زیادکردنی تێبینی تر',
    },
    step6: {
      gcsTitle: 'پێوەری گلاسکۆ (GCS)',
      eyeTitle: 'کردنەوەی چاو',
      verbalTitle: 'وەڵامدانەوەی قسەیی',
      motorTitle: 'وەڵامدانەوەی جووڵەیی',
      maxLabel: (n) => `بەرزترین ${n}`,
      eyeOptions: {
        4: 'خۆکارانە',
        3: 'بە دەنگ',
        2: 'بە ئازار',
        1: 'هیچ وەڵامێک نییە',
      },
      verbalOptions: {
        5: 'ئاگادار و ڕێک',
        4: 'سەرلێشێواو',
        3: 'قسەی نەگونجاو',
        2: 'دەنگی ناڕوون',
        1: 'هیچ وەڵامێک نییە',
      },
      motorOptions: {
        6: 'فەرمان جێبەجێ دەکات',
        5: 'شوێنی ئازار دیاری دەکات',
        4: 'کشانەوە لە ئازار',
        3: 'چەمانەوەی نائاسایی',
        2: 'درێژبوونەوەی نائاسایی',
        1: 'هیچ وەڵامێک نییە',
      },
      painTitle: 'پێوەری ئازار',
      scoreBadge: (s) => `نمرە: ${s} / 10`,
      numericalScale: 'پێوەری ژمارەیی (٠–١٠)',
      pain0: '٠ • بێ ئازار',
      pain5: '٥ • مامناوەند',
      pain10: '١٠ • توندترین',
      wongBakerTitle: 'پێوەری ڕووخساری وۆنگ-بەیکەر',
      faces: {
        0: 'بێ ئازار',
        2: 'کەمێک ئازار',
        4: 'تۆزێک زیاتر',
        6: 'ئازاری زیاتر',
        8: 'ئازارێکی زۆر',
        10: 'توندترین ئازار',
      },
    },
    step7: {
      mrsTitle: 'پێوەری رانکن (mRS)',
      mrsOptions: {
        0: 'هیچ نیشانەیەک نییە',
        1: 'پەککەوتەیی ناگرنگ (کاری ئاسایی دەکات)',
        2: 'پەککەوتەیی کەم',
        3: 'پەککەوتەیی مامناوەند',
        4: 'پەککەوتەیی مامناوەند بۆ توند',
        5: 'پەککەوتەیی توند',
        6: 'گیانلەدەستدان',
      },
      edemaTitle: 'پێوەری ئاوسان (Edema)',
      noEdema: 'بێ ئاوسان',
      gradeCol: 'پلە',
      depthCol: 'قووڵی چاڵ',
      reboundCol: 'کاتی گەڕانەوە',
      edemaGrades: {
        '1': { title: 'پلە ١', depth: 'چوونەژوورەوە ≤ ٢ ملم', rebound: 'دەستبەجێ نامێنێت' },
        '2': { title: 'پلە ٢', depth: 'چوونەژوورەوە ٢–٤ ملم', rebound: '١٠–١٥ چرکە دەمێنێتەوە' },
        '3': { title: 'پلە ٣', depth: 'چوونەژوورەوە ٤–٦ ملم', rebound: 'زیاتر لە ١ خولەک' },
        '4': { title: 'پلە ٤', depth: 'چوونەژوورەوە ٦–٨ ملم', rebound: 'تا ٢–٥ خولەک' },
      },
      edemaLocationPlaceholder: 'شوێنی ئاوسان و تێبینی (بۆ نموونە: هەردوو پێ و قولەپێ)...',
      addLocationNote: 'زیادکردنی شوێن / تێبینی',
    },
    step8: {
      chart1Title: 'خشتەی ١: سیستەمی خاڵبەندی NEWS2',
      readOnlyRef: 'تەنها بۆ سەیرکردن',
      physParamScoring: 'خاڵبەندیی نیشانە فیزیۆلۆژییەکان',
      swipeTable: 'خشتەکە بجوڵێنە ←',
      physParamCol: 'پێوەری فیزیۆلۆژی',
      scoreCol: 'خاڵ',
      chart1Rows: {
        rr: 'ڕێژەی هەناسەدان (لە خولەکێکدا)',
        spo2_1: 'ئۆکسجین SpO2 پێوەری ١ (%)',
        spo2_2: 'ئۆکسجین SpO2 پێوەری ٢ (%)',
        airO2: 'هەوا یان ئۆکسجین؟',
        sbp: 'پەستانی خوێنی سیستۆلیک (mmHg)',
        pulse: 'لێدانی دڵ (لە خولەکێکدا)',
        consciousness: 'ئاستی هۆشیاری',
        temp: 'پلەی گەرمی (°C)',
        oxygen: 'ئۆکسجین',
        air: 'هەوا',
        alert: 'هۆشیار (Alert)',
        scale2Air: '88–92 / ≥93 لەسەر هەوا',
        scale2O2_1: '93–94 لەسەر ئۆکسجین',
        scale2O2_2: '95–96 لەسەر ئۆکسجین',
        scale2O2_3: '≥97 لەسەر ئۆکسجین',
      },
      riskTableTitle: 'مەترسی کلینیکی و وەڵامدانەوەی خاڵی NEWS',
      newScoreCol: 'کۆی خاڵی NEWS',
      clinicalRiskCol: 'ئاستی مەترسی',
      responseCol: 'وەڵامدانەوەی پزیشکی',
      agg04: 'کۆی خاڵ ٠–٤',
      redScore: 'خاڵی سوور (خاڵی ٣ لە هەر پێوەرێکی تاکدا)',
      agg56: 'کۆی خاڵ ٥–٦',
      agg7Plus: 'کۆی خاڵ ٧ یان زیاتر',
      chart3Title: 'خشتەی ٣: چاودێری NEWS2',
      riskSuffix: 'مەترسی',
      fullName: 'ناوی تەواو',
      fullNamePlaceholder: 'ناوی تەواوی نەخۆش بنووسە',
      dob: 'بەرواری لەدایکبوون',
      dateOfAdmission: 'بەرواری خەواندن',
      obsDate: 'بەرواری چاودێری',
      obsTime: 'کاتی چاودێری',
      rangeValueCol: 'مەودا / بەها',
      sections: {
        rr: 'هەناسەدان (لە خولەکێکدا)',
        air: 'هەوا یان ئۆکسجین؟',
        bp: 'C — پەستانی خوێن (سیستۆلیک، mmHg)',
        pulse: 'C — لێدانی دڵ (لە خولەکێکدا)',
        avpu: 'D — هۆشیاری (AVPU)',
        temp: 'E — پلەی گەرمی (°C)',
      },
      airRows: {
        air: 'A = هەوای ئاسایی',
        o2flow: 'O2 لیتر/خولەک',
        o2device: 'ئامێر',
        o2flowPlaceholder: 'بۆ نموونە: 4 L/min',
        o2devicePlaceholder: 'بۆ نموونە: Nasal cannula',
      },
      avpuLabels: {
        Alert: 'Alert (هۆشیار)',
        Confusion: 'Confusion (سەرلێشێواو)',
        V: 'V (بە دەنگ)',
        P: 'P (بە ئازار)',
        U: 'U (بێوەڵام)',
      },
      newsTotal: 'کۆی گشتی NEWS',
      riskLevels: {
        Low: 'نزم',
        'Low–Medium': 'نزم–مامناوەند',
        Medium: 'مامناوەند',
        High: 'بەرز',
      },
      responses: {
        'Ward-based response': 'چاودێری ئاسایی ناو قاوش',
        'Urgent ward-based response': 'چاودێری بەپەلەی ناو قاوش',
        'Key threshold for urgent response': 'ئاستی گرنگ بۆ وەڵامدانەوەی بەپەلە',
        'Urgent or emergency response': 'وەڵامدانەوەی بەپەلە یان فریاگوزاری',
      },
    },
    step9: {
      title: 'پلانی چاودێری قوتابی پەرستاری',
      subtitle: 'زانکۆی ڕاپەڕین — کۆلێژی پەرستاری',
      entryNum: (n) => `خاڵی پلانی #${n}`,
      carePlanEntryTitle: (n) => `پلانی چاودێری #${n}`,
      fourStepBadge: 'پلانی ٤ قۆناغی',
      customTitlePlaceholder: 'ناونیشانی خۆت بنووسە (بۆ نموونە: هۆشیارکردنەوەی نەخۆش، پلانی دەرچوون)...',
      keyPoints: 'خاڵە سەرەکییەکان',
      addBullet: 'زیادکردنی خاڵ',
      bulletPlaceholder: 'خاڵێکی پلانی چاودێری بنووسە...',
      descriptionLabel: 'ڕوونکردنەوە / تێبینی کلینیکی',
      customNotePlaceholder: 'تێبینی کلینیکی ورد بۆ ئەم بڕگەیە بنووسە...',
      addMoreEntry: 'زیادکردنی پلانی چاودێری تر',
      sections: {
        diagnosis: {
          title: '١. دەستنیشانکردنی پەرستاری',
          bulletPlaceholder: 'بۆ نموونە: ئازاری گورچیلە، سەرئێشە، لاوازی...',
          notePlaceholder: 'وردەکاری دەستنیشانکردنی پەرستاری بنووسە...',
        },
        goals: {
          title: '٢. ئامانج و دەرەنجام',
          bulletPlaceholder: 'بۆ نموونە: کەمکردنەوەی ئازار، پشکنینی CBC...',
          notePlaceholder: 'وردەکاری ئامانج و دەرەنجامی چاوەڕوانکراو بنووسە...',
        },
        interventions: {
          title: '٣. دەستوەردانە پەرستارییەکان',
          bulletPlaceholder: 'بۆ نموونە: پێدانی دەرمانی خوێنهێنەر (IV)...',
          notePlaceholder: 'وردەکاری دەستوەردانە پەرستارییەکان بنووسە...',
        },
        evaluation: {
          title: '٤. هەڵسەنگاندنی دەرەنجام',
          bulletPlaceholder: 'بۆ نموونە: ئازار کەم بووەتەوە، پلەی گەرمی دابەزیوە...',
          notePlaceholder: 'پوختەی هەڵسەنگاندن بنووسە...',
        },
      },
    },
    summary: {
      stepLabel: 'هەنگاوی ١٠ • پوختەی کۆتایی و دابەزاندنی PDF',
      completedHeading: 'هەڵسەنگاندنەکە پاشەکەوت کرا و تەواو بوو',
      storedLocallyFor: (name) => `پاشەکەوت کراوە بۆ ${name}`,
      print: 'چاپکردن',
      editCarePlan: '← دەستکاریکردنی پلانی چاودێری',
      startNewPatient: 'نەخۆشێکی نوێ',
      downloadPdf: 'دابەزاندنی PDF',
      generatingPdf: 'PDF ئامادە دەکرێت...',
      pdfErrorFallback: 'نەتوانرا PDF دروست بکرێت. چاپکردن (Print) بەکاربهێنە.',
      officialBanner: 'زانکۆی ڕاپەڕین — کۆلێژی پەرستاری | زانیاری نەخۆش و هەڵسەنگاندنی کلینیکی',
      formTitle: 'فۆڕمی پزیشکی پەرستاری قۆناغی دووەم',
      recordId: 'ژمارەی تۆمار',
      completed: 'کاتی تەواوکردن',
      studentNurseDetails: 'زانیاری قوتابی / پەرستار',
      patientDetails: 'زانیاری نەخۆش',
      assessmentDate: 'بەرواری هەڵسەنگاندن',
      ageGender: 'تەمەن / ڕەگەز',
      blood: 'خوێن',
      ward: 'قاوش',
      admission: 'خەواندن',
      sec1Title: 'زانیاری قوتابی و کەیس',
      sec2Title: 'زانیاری نەخۆش، خەواندن و SOCRATES',
      handHygieneLabel: 'شوشتنی دەست و مۆڵەت وەرگرتن',
      confirmed: 'پشتڕاستکراوە',
      notMarked: 'دیاری نەکراوە',
      arrivalNotes: 'تێبینی گەیشتن',
      chiefComplaintShort: 'سکاڵای سەرەکی و ماوەکەی',
      socratesHeader: 'شیکردنەوەی سکاڵای ئێستا (SOCRATES — هەموو ٩ بڕگەکە)',
      keyCol: 'پیت',
      itemCol: 'بڕگە',
      recordedFindingCol: 'دەرەنجامی تۆمارکراو',
      extraClinicalNotes: 'تێبینی کلینیکی زیادە',
      sec3Title: 'مێژووی پزیشکی، دەروونی، هەستیاری و دەرمان',
      otherPmhNote: 'نەخۆشی پێشووی تر / تێبینی',
      familyDetails: 'وردەکاری خێزانی',
      vaccineCol: 'ڤاکسین',
      sec4Title: 'مێژووی کۆمەڵایەتی، کوتانەکان و نیشانە زیندەییەکان',
      sec5Title: 'پشکنینی کۆئەندامەکان (هەموو ٩ کۆئەندامەکە)',
      extraFindingsNotes: 'دەرەنجام و تێبینی زیادە:',
      sec6Title: 'پێوەری گلاسکۆ (GCS) و هەڵسەنگاندنی ئازار',
      gcsCardTitle: 'پێوەری گلاسکۆ (GCS)',
      totalGcsScore: 'کۆی گشتی GCS',
      painCardTitle: 'پێوەری ئازار (ژمارەیی و وۆنگ-بەیکەر)',
      numericalRating: 'پێوەری ژمارەیی (٠–١٠)',
      wongBakerScale: 'پێوەری وۆنگ-بەیکەر',
      faceLabel: (score, label) => `ڕووخساری ${score} — ${label}`,
      sec7Title: 'دۆخی کارکردن (mRS) و پێوەری ئاوسان',
      mrsLabel: 'پێوەری رانکن (mRS)',
      mrsScoreValue: (score, label) => `نمرە ${score} — ${label}`,
      edemaGradeLabel: 'پلەی ئاوسان',
      noPittingEdema: 'نییە (بێ ئاوسان)',
      edemaLocationLabel: 'شوێنی ئاوسان',
      sec8Title: 'سیستەمی خاڵبەندی و چاودێری NEWS2',
      physParameterCol: 'پێوەری فیزیۆلۆژی',
      recordedRangeCol: 'مەودا / بەهای تۆمارکراو',
      supplementalO2Details: 'وردەکاری ئۆکسجینی زیادە',
      flowRate: 'خێرایی ڕۆیشتن',
      device: 'ئامێر',
      clinicalRiskLabel: (risk) => `مەترسی کلینیکی: ${risk}`,
      sec9Title: 'پلانی چاودێری قوتابی پەرستاری',
      footerSystemTitle: 'سیستەمی دیجیتالی هەڵسەنگاندنی کلینیکی گەوران',
      footerUniversitySub: 'دروستکراوە بۆ زانکۆی ڕاپەڕین — کۆلێژی پەرستاری',
      footerDevName: 'پەرەپێدراوە لەلایەن AB EMAAN',
      footerDevSub: 'قوتابی ئەندازیاری نرمامێر • کۆلێژی ئەندازیاری',
      footerQuote: 'بە باوەڕ و وردبینی دروستکراوە بۆ خزمەتکردنی تەندروستی.',
      footerFacebook: 'فەیسبووک: Ab Emaan',
    },
    developerFooter: {
      developedByLine: 'گەشەپێدراوە لەلایەن Ab Emaan · کۆلێژی ئەندازیاری',
      contactTrigger: 'پەیوەندی بە گەشەپێدەر',
      modalTitle: 'زانیاری گەشەپێدەر',
      name: 'Ab Emaan',
      role: 'Software Engineering Student • College of Engineering',
      facebookLabel: 'Facebook — Ab Emaan',
    },
  },
};
