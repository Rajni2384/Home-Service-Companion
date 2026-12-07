import { ServiceCategoryConfig, ServiceCategoryId } from '../types/servicePlan';

export const SERVICE_CATEGORIES: ServiceCategoryConfig[] = [
  {
    id: 'plumbing',
    label: 'Plumbing',
    shortSummary: 'Leaks, drain clearing, fixture replacements, water heaters, and pipe repairs.',
    typicalVisitWindow: '1 to 3 hours',
    diagnosticQuestions: [
      {
        id: 'plumb_symptom',
        prompt: 'What is happening right now?',
        placeholder: 'e.g., Slow drip under kitchen sink, low pressure, or backed-up drain',
        options: ['Active leak or drip', 'Clogged or slow drain', 'Fixture replacement', 'Water heater issue', 'Low water pressure'],
      },
      {
        id: 'plumb_shutoff',
        prompt: 'Have you located the local or main water shutoff valve?',
        placeholder: 'e.g., Under sink valve turns freely / Main valve in basement',
        options: ['Yes, local shutoff works', 'Only main shutoff works', 'Not sure where it is'],
      },
      {
        id: 'plumb_duration',
        prompt: 'How long has this issue been noticeable?',
        placeholder: 'e.g., Started this morning / Recurring over 3 weeks',
      },
    ],
    defaultPrepChecklist: [
      'Clear items stored under sinks or around the affected fixture',
      'Confirm access to the main water shutoff valve before the visit',
      'Place towels or a catch basin under active drips to protect cabinetry',
      'Note the approximate age or brand of the faucet, toilet, or water heater',
    ],
    questionsToAskProviders: [
      'Is a diagnostic or trip fee credited toward the repair if I proceed?',
      'Do you bring standard replacement valves and seals on the truck?',
      'Are both parts and labor covered under your workmanship warranty?',
    ],
    safetyNotes: [
      'If water is spreading near outlets or electrical appliances, shut off power at the breaker first.',
      'Avoid using harsh chemical drain cleaners right before a plumber arrives, as splashback poses burn risks.',
    ],
  },
  {
    id: 'electrical',
    label: 'Electrical',
    shortSummary: 'Outlets, breaker panels, ceiling fans, lighting fixtures, and circuit troubleshooting.',
    typicalVisitWindow: '1 to 4 hours',
    diagnosticQuestions: [
      {
        id: 'elec_scope',
        prompt: 'Which type of electrical work do you need?',
        placeholder: 'e.g., Tripping breaker, dead outlet, new light fixture, or EV charger quote',
        options: ['Tripping breaker or flicker', 'Dead outlet or switch', 'Fixture or fan install', 'Panel upgrade or inspection'],
      },
      {
        id: 'elec_panel',
        prompt: 'Are circuits labeled on your main breaker panel?',
        placeholder: 'e.g., Mostly labeled / Unlabeled older panel',
        options: ['Yes, clearly labeled', 'Partially labeled', 'Unlabeled or unsure'],
      },
      {
        id: 'elec_warnings',
        prompt: 'Have you noticed warmth, buzzing, or burnt odors?',
        placeholder: 'e.g., No odors, just trips when microwave and toaster run together',
      },
    ],
    defaultPrepChecklist: [
      'Ensure at least 3 feet of clear workspace in front of the main breaker panel',
      'Unplug sensitive electronics on affected circuits prior to testing',
      'Have any owner-supplied fixtures or smart switches unboxed and ready',
      'Write down which rooms lose power if the technician needs to shut off circuits',
    ],
    questionsToAskProviders: [
      'Are you licensed and insured for residential electrical work in this area?',
      'Will this work require a municipal permit or inspection?',
      'Do you charge flat-rate per task or hourly plus materials?',
    ],
    safetyNotes: [
      'If an outlet is sparking, hot to the touch, or smells like burning plastic, switch off that breaker immediately.',
      'Do not attempt to open the dead-front cover of your breaker panel yourself.',
    ],
  },
  {
    id: 'cleaning',
    label: 'Cleaning',
    shortSummary: 'Deep residential cleans, move-in/move-out prep, post-renovation dust removal, and routine upkeep.',
    typicalVisitWindow: '2 to 5 hours',
    diagnosticQuestions: [
      {
        id: 'clean_type',
        prompt: 'What level of cleaning fits your home right now?',
        placeholder: 'e.g., Seasonal deep clean, kitchen/bath focus, or move-out clean',
        options: ['Standard maintenance clean', 'Deep clean (baseboards & buildup)', 'Move-in / Move-out', 'Post-renovation cleanup'],
      },
      {
        id: 'clean_size',
        prompt: 'How many bedrooms and bathrooms should be included?',
        placeholder: 'e.g., 3 bedrooms, 2.5 baths, plus finished basement',
      },
      {
        id: 'clean_surfaces',
        prompt: 'Are there delicate surfaces or fragrance sensitivities to note?',
        placeholder: 'e.g., Unsealed marble counters, hardwood floors, fragrance-free preferred',
      },
    ],
    defaultPrepChecklist: [
      'Pick up clutter, toys, and loose laundry so surfaces are accessible',
      'Store away fragile keepsakes, jewelry, and important paperwork',
      'Confirm whether the team brings eco-friendly supplies or uses yours',
      'Designate a quiet room or crate area for household pets during vacuuming',
    ],
    questionsToAskProviders: [
      'Is your quote a flat package price or an hourly rate per cleaner?',
      'Do you send a solo cleaner or a multi-person crew, and are staff background-checked?',
      'What specific tasks (inside oven, fridge, windows) count as add-ons?',
    ],
    safetyNotes: [
      'Verify whether cleaning products are safe around children, pets, and natural stone surfaces.',
      'Never leave exterior doors propped open unattended while equipment is loaded.',
    ],
  },
  {
    id: 'ac_repair',
    label: 'AC Repair',
    shortSummary: 'Cooling diagnostics, thermostat issues, refrigerant checks, drain lines, and seasonal tune-ups.',
    typicalVisitWindow: '1.5 to 3 hours',
    diagnosticQuestions: [
      {
        id: 'ac_issue',
        prompt: 'What symptoms are you noticing with your cooling system?',
        placeholder: 'e.g., Blowing warm air, weak airflow, loud outdoor unit, or water leak',
        options: ['Running but blowing warm air', 'System will not turn on', 'Water pooling near indoor unit', 'Unusual noise or odor', 'Routine seasonal tune-up'],
      },
      {
        id: 'ac_filter',
        prompt: 'When was the air filter last replaced?',
        placeholder: 'e.g., Replaced last week / More than 3 months ago',
        options: ['Within last 30 days', '1 to 3 months ago', 'Over 3 months / Unsure'],
      },
      {
        id: 'ac_unit_type',
        prompt: 'What type of system do you have?',
        placeholder: 'e.g., Central split system, ductless mini-split, or heat pump',
      },
    ],
    defaultPrepChecklist: [
      'Clear plants, storage boxes, or debris within 2 feet of the outdoor condenser unit',
      'Ensure clear ladder or walking access to the indoor air handler, attic, or closet',
      'Note the thermostat brand and whether any error codes appear on screen',
      'If ice has formed on indoor refrigerant lines, turn cooling OFF (fan ON) before arrival',
    ],
    questionsToAskProviders: [
      'Does the diagnostic fee include checking refrigerant pressures and condensate drain lines?',
      'If refrigerant is low, do you test for leaks before topping off?',
      'Are common capacitors and contactors stocked on the service vehicle?',
    ],
    safetyNotes: [
      'Running a frozen AC coil can damage the compressor; switch the thermostat to Off if you see ice.',
      'Keep pets indoors while outdoor condenser access gates remain open.',
    ],
  },
  {
    id: 'appliance_repair',
    label: 'Appliance Repair',
    shortSummary: 'Refrigerators, washers, dryers, dishwashers, ovens, and ranges.',
    typicalVisitWindow: '1 to 2.5 hours',
    diagnosticQuestions: [
      {
        id: 'app_type',
        prompt: 'Which appliance needs attention, and what is the brand?',
        placeholder: 'e.g., Bosch dishwasher, LG front-load washer, Whirlpool fridge',
      },
      {
        id: 'app_model',
        prompt: 'Do you have the model and serial number from the rating sticker?',
        placeholder: 'e.g., Model WFW5620HW0 (found inside door frame)',
      },
      {
        id: 'app_behavior',
        prompt: 'What error code or fault behavior is occurring?',
        placeholder: 'e.g., Code OE, not draining, fridge warm while freezer stays cold',
      },
    ],
    defaultPrepChecklist: [
      'Photograph the model and serial number plate inside the door or back panel',
      'Empty standing water or perishable food if the technician needs to tilt or pull the unit',
      'Protect hardwood or vinyl flooring in front of heavy appliances with cardboard or towels',
      'Locate the dedicated outlet or gas shutoff behind or beside the appliance',
    ],
    questionsToAskProviders: [
      'Do you service this specific brand and carry OEM replacement parts?',
      'If a part must be ordered, is the return installation trip included in the quote?',
      'What warranty applies to replacement motors, pumps, or control boards?',
    ],
    safetyNotes: [
      'If you smell natural gas near a stove or dryer, evacuate and contact your gas utility immediately.',
      'Avoid pulling heavy stacked laundry units forward alone to prevent strain or hose tears.',
    ],
  },
  {
    id: 'painting',
    label: 'Painting',
    shortSummary: 'Interior rooms, trim and doors, drywall patching, exterior touch-ups, and color refreshes.',
    typicalVisitWindow: 'Half day to multiple days',
    diagnosticQuestions: [
      {
        id: 'paint_area',
        prompt: 'Which spaces or surfaces are being painted?',
        placeholder: 'e.g., Living room walls & ceiling, 4 interior doors, or exterior porch trim',
        options: ['Single room interior', 'Multiple rooms / whole floor', 'Trim, doors, or cabinets', 'Exterior siding or trim'],
      },
      {
        id: 'paint_prep',
        prompt: 'What surface repairs are needed beforehand?',
        placeholder: 'e.g., Nail holes, minor drywall cracks, water stain sealing, or peeling paint',
      },
      {
        id: 'paint_supply',
        prompt: 'Who is supplying the paint and primer?',
        placeholder: 'e.g., Contractor supplies Sherwin-Williams / Homeowner already bought paint',
        options: ['Provider supplies paint', 'I already purchased paint', 'Undecided — want advice'],
      },
    ],
    defaultPrepChecklist: [
      'Take down wall art, curtains, and light switch cover plates if requested',
      'Move small furniture and breakables toward the center of the room',
      'Write down exact paint color names, sheen (matte/eggshell/satin), and brand preferences',
      'Plan ventilation routes and keep windows accessible for low-VOC drying',
    ],
    questionsToAskProviders: [
      'How many coats of primer and finish paint are included in the written estimate?',
      'Does your quote include surface sanding, caulking, and drywall patching?',
      'How do you protect floors, built-in cabinetry, and fixtures during prep?',
    ],
    safetyNotes: [
      'Homes built before 1978 may contain lead-based paint layers; ask about EPA-safe sanding practices.',
      'Ensure good cross-ventilation while primers and oil-based trim enamels cure.',
    ],
  },
  {
    id: 'other',
    label: 'Other / Not sure',
    shortSummary: 'General handyman tasks, multi-trade inspections, or troubleshooting an unclear household issue.',
    typicalVisitWindow: '1 to 3 hours',
    diagnosticQuestions: [
      {
        id: 'other_issue',
        prompt: 'Describe what you are noticing or hoping to get done',
        placeholder: 'e.g., Mystery moisture spot on hallway ceiling, sticking front door, or deck railing wobble',
      },
      {
        id: 'other_location',
        prompt: 'Where in the home is this located, and is it getting worse?',
        placeholder: 'e.g., Upstairs hallway near bathroom wall; noticed after heavy rain',
      },
      {
        id: 'other_goal',
        prompt: 'Are you looking for diagnosis first, or a full repair quote?',
        placeholder: 'e.g., Need someone to inspect and tell me which trade specialist is needed',
        options: ['Diagnosis / inspection first', 'Small multi-task handyman visit', 'Full repair quote'],
      },
    ],
    defaultPrepChecklist: [
      'Take 3–4 clear photos of the area in good daylight (wide view + close-up)',
      'Jot down when the symptom happens (rain, heavy appliance use, temperature swings)',
      'Clear furniture or storage blocking access to the wall, floor, or crawlspace',
      'Check if similar issues exist anywhere else in the home before the walkthrough',
    ],
    questionsToAskProviders: [
      'Based on my description, does this fall within your core trade or require a specialist?',
      'What is your minimum service call or inspection fee?',
      'Will you provide a written scope breakdown before starting any major work?',
    ],
    safetyNotes: [
      'Avoid disturbing suspected mold, asbestos insulation, or unknown structural cracks before assessment.',
      'Make sure ladders or attic pull-downs have sturdy, unobstructed footing.',
    ],
  },
];

export const CATEGORY_MAP: Record<ServiceCategoryId, ServiceCategoryConfig> =
  SERVICE_CATEGORIES.reduce((acc, category) => {
    acc[category.id] = category;
    return acc;
  }, {} as Record<ServiceCategoryId, ServiceCategoryConfig>);

export function getCategoryConfig(categoryId: ServiceCategoryId): ServiceCategoryConfig {
  return CATEGORY_MAP[categoryId] ?? CATEGORY_MAP.other;
}
