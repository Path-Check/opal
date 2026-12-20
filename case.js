/* ---------- sample clinical case (fictional) ----------
   Kayla Marie Lee, 38, Olmsted County MN, experiencing sheltered homelessness.
   Story: ED visit for left-leg cellulitis with uncontrolled type 2 diabetes (11/28/2026),
   wound culture grows MSSA, X-ray rules out osteomyelitis, Tdap given; primary-care
   follow-up 12/05/2026 adds lisinopril + atorvastatin, raises metformin, PCV20 given,
   smoking-cessation counseling; diabetes labs resulted 12/06/2026.
   Codes: ICD-10-CM, CPT, LOINC, RxNorm, CVX, SNOMED CT, UCUM units. All people and
   facilities are invented. */
const PT={id:'kayla-lee',first:'Kayla',middle:'Marie',last:'Lee',dob:'1988-06-14',sex:'female',mrn:'RH-0048213',phone:'507-555-0142',
 addr:{line:['c/o Riverside Community Outreach','310 3rd Ave SE'],city:'Rochester',state:'MN',zip:'55904',use:'temp'},lang:'English'};
const ORG={rh:'Riverside Health Emergency Department',nmc:'Northside Medical Center Family Medicine',lp:'Lakeview Pharmacy'};
const dx=(c,d)=>({c,d});
const caseRecords=()=>[
 {id:'r5',title:'Lab results: diabetes and heart health',facility:'Northside Medical Center',date:'12/06/2026',iso:'2026-12-06',type:'Lab results',patient:'Kayla Lee',clinician:'Ordered by Dr. Priya Shah, MD',
  detail:'A1c 9.2% (high). LDL 138 mg/dL (high). Kidney function normal; urine albumin mildly raised.',
  info:{kind:'labs',collected:'2026-12-05T10:40:00-06:00',specimen:'Blood (venous) and random urine',
   panels:[
    {name:'Hemoglobin A1c',loinc:'4548-4',cpt:'83036',rows:[['Hemoglobin A1c','4548-4',9.2,'%','<5.7','H','Hemoglobin A1c/Hemoglobin.total in Blood']]},
    {name:'Basic metabolic panel',loinc:'51990-0',cpt:'80048',rows:[
     ['Glucose','2345-7',212,'mg/dL','70–99','H','Glucose [Mass/volume] in Serum or Plasma'],
     ['Urea nitrogen (BUN)','3094-0',14,'mg/dL','6–20','','Urea nitrogen [Mass/volume] in Serum or Plasma'],
     ['Creatinine','2160-0',0.86,'mg/dL','0.57–1.00','','Creatinine [Mass/volume] in Serum or Plasma'],
     ['eGFR (CKD-EPI 2021)','98979-8',89,'mL/min/{1.73_m2}','≥60','','Glomerular filtration rate/1.73 sq M.predicted [Volume Rate/Area] in Serum, Plasma or Blood by Creatinine-based formula (CKD-EPI 2021)'],
     ['Sodium','2951-2',137,'mmol/L','135–145','','Sodium [Moles/volume] in Serum or Plasma'],
     ['Potassium','2823-3',4.3,'mmol/L','3.5–5.1','','Potassium [Moles/volume] in Serum or Plasma'],
     ['Chloride','2075-0',101,'mmol/L','98–107','','Chloride [Moles/volume] in Serum or Plasma'],
     ['Carbon dioxide','2028-9',24,'mmol/L','22–29','','Carbon dioxide, total [Moles/volume] in Serum or Plasma'],
     ['Calcium','17861-6',9.4,'mg/dL','8.6–10.2','','Calcium [Mass/volume] in Serum or Plasma']]},
    {name:'Lipid panel',loinc:'24331-1',cpt:'80061',rows:[
     ['Total cholesterol','2093-3',221,'mg/dL','<200','H','Cholesterol [Mass/volume] in Serum or Plasma'],
     ['Triglycerides','2571-8',236,'mg/dL','<150','H','Triglyceride [Mass/volume] in Serum or Plasma'],
     ['HDL cholesterol','2085-9',36,'mg/dL','≥50','L','Cholesterol in HDL [Mass/volume] in Serum or Plasma'],
     ['LDL cholesterol (calculated)','13457-7',138,'mg/dL','<100','H','Cholesterol in LDL [Mass/volume] in Serum or Plasma by calculation']]},
    {name:'Urine albumin/creatinine ratio',loinc:'14959-1',cpt:'82043, 82570',rows:[['Albumin/creatinine ratio, urine','14959-1',42,'mg/g','<30','H','Microalbumin/Creatinine [Mass Ratio] in Urine']]}],
   note:'A1c and lipids are above goal. Urine albumin is mildly raised, an early kidney sign in diabetes, which is one reason lisinopril was started.'}},
 {id:'r4',title:'Visit summary: primary care follow-up',facility:'Northside Medical Center',date:'12/05/2026',iso:'2026-12-05',type:'Visit summaries',patient:'Kayla Lee',clinician:'Dr. Priya Shah, MD (Family Medicine)',
  detail:'Leg infection healing. Diabetes not at goal; metformin raised, lisinopril and atorvastatin started. Pneumonia vaccine given.',
  info:{kind:'visit',cls:'AMB',start:'2026-12-05T09:30:00-06:00',end:'2026-12-05T10:35:00-06:00',
   reason:'Follow-up after ER visit for left leg cellulitis; diabetes and blood pressure check.',
   vitals:[['Temperature','8310-5',98.4,'[degF]','°F'],['Blood pressure','85354-9',[142,88],'mm[Hg]','mmHg'],['Heart rate','8867-4',84,'/min','bpm'],['Respiratory rate','9279-1',16,'/min','/min'],['Oxygen saturation','59408-5',98,'%','%'],['Body weight','29463-7',198,'[lb_av]','lb'],['BMI','39156-5',32.1,'kg/m2','kg/m²']],
   exam:'Left shin redness down to a 3 cm area, no warmth or drainage. Feet: intact skin, normal monofilament sensation.',
   dx:[dx('L03.116','Cellulitis of left lower limb'),dx('E11.65','Type 2 diabetes mellitus with hyperglycemia'),dx('I10','Essential (primary) hypertension'),dx('E78.5','Hyperlipidemia, unspecified'),dx('F17.210','Nicotine dependence, cigarettes, uncomplicated'),dx('Z59.01','Sheltered homelessness'),dx('Z79.84','Long term (current) use of oral hypoglycemic drugs'),dx('Z23','Encounter for immunization')],
   procs:[['99214','Office or other outpatient visit, established patient, moderate MDM'],['99406','Smoking and tobacco use cessation counseling, 3–10 minutes'],['90677','Pneumococcal conjugate vaccine, 20 valent (PCV20), IM'],['90471','Immunization administration, first vaccine'],['36415','Collection of venous blood by venipuncture']],
   plan:['Finish cephalexin today (day 7 of 7).','Increase metformin to 1,000 mg twice daily with meals.','Start lisinopril 10 mg daily and atorvastatin 20 mg nightly.','Quit-smoking counseling given; patient wants to cut down first.','Referred to the Olmsted County housing navigator and diabetes educator.','Return in 4 weeks for blood pressure check; repeat A1c in 3 months.'],
   meds:[['Metformin 500 mg tablet','2 tablets by mouth twice daily with meals','861007'],['Lisinopril 10 mg tablet','1 tablet by mouth once daily','314076'],['Atorvastatin 20 mg tablet','1 tablet by mouth at bedtime','617310']]}},
 {id:'r6',title:'Current medications',facility:'Northside Medical Center',date:'12/05/2026',iso:'2026-12-05',type:'Medications',patient:'Kayla Lee',clinician:'Reconciled by Dr. Priya Shah, MD',
  detail:'Metformin, lisinopril and atorvastatin active. Cephalexin course completed.',
  info:{kind:'meds',rows:[
   ['Metformin 500 mg tablet','2 tablets by mouth twice daily with meals','861007','active','2025-03-18','Dr. Priya Shah, MD'],
   ['Lisinopril 10 mg tablet','1 tablet by mouth once daily','314076','active','2026-12-05','Dr. Priya Shah, MD'],
   ['Atorvastatin 20 mg tablet','1 tablet by mouth at bedtime','617310','active','2026-12-05','Dr. Priya Shah, MD'],
   ['Cephalexin 500 mg capsule','1 capsule by mouth 4 times daily for 7 days','309114','completed','2026-11-28','Dr. Alicia Moreno, MD']]}},
 {id:'r7',title:'Immunization record',facility:'Northside Medical Center',date:'12/05/2026',iso:'2026-12-05',type:'Immunizations',patient:'Kayla Lee',clinician:'From the Minnesota immunization registry (sample)',
  detail:'PCV20 (12/2026), Tdap (11/2026), influenza 2026–27 (10/2026), hepatitis B series (2011).',
  info:{kind:'imm',rows:[
   ['Pneumococcal conjugate (PCV20)','2026-12-05','LD','Left deltoid','PV2611-K','216','90677',ORG.nmc],
   ['Tdap','2026-11-28','RD','Right deltoid','TD2610-B','115','90715',ORG.rh],
   ['Influenza, 2026–27 (IIV3, preservative free)','2026-10-02','LD','Left deltoid','FL2609-A','140','90656',ORG.lp],
   ['Hepatitis B, adult (dose 3 of 3)','2011-08-19','LD','Left deltoid','HB1107-C','43','90746','Harbor Community Clinic']]}},
 {id:'r3',title:'Lab results: wound culture',facility:'Riverside Health',date:'11/30/2026',iso:'2026-11-30',type:'Lab results',patient:'Kayla Lee',clinician:'Ordered by Dr. Alicia Moreno, MD',
  detail:'Staphylococcus aureus, methicillin-susceptible (MSSA). Sensitive to cephalexin\'s class.',
  info:{kind:'micro',collected:'2026-11-28T21:05:00-06:00',specimen:'Wound swab, left lower leg',loinc:'6462-6',test:'Bacteria identified in Wound by Culture',cpt:[['87070','Culture, bacterial; any other source except urine, blood or stool'],['87077','Culture, bacterial; aerobic isolate, additional methods for identification'],['87186','Susceptibility studies, microdilution (MIC)']],
   gram:['664-3','Gram positive cocci in clusters'],organism:['3092008','Staphylococcus aureus','Methicillin-susceptible'],
   sus:[['Oxacillin','S','≤0.25'],['Cefazolin','S','≤2'],['Clindamycin','S','≤0.25'],['Trimethoprim/sulfamethoxazole','S','≤10'],['Doxycycline','S','≤0.5'],['Vancomycin','S','1']]}},
 {id:'r1',title:'Visit summary: emergency department',facility:'Riverside Health',date:'11/28/2026',iso:'2026-11-28',type:'Visit summaries',patient:'Kayla Lee',clinician:'Dr. Alicia Moreno, MD (Emergency Medicine)',
  detail:'Left leg cellulitis with high blood sugar. Culture taken, X-ray normal, Tdap given. Discharged on cephalexin.',
  info:{kind:'visit',cls:'EMER',start:'2026-11-28T19:42:00-06:00',end:'2026-11-29T00:15:00-06:00',
   reason:'Red, painful, swollen left shin for 3 days after a scrape; feeling feverish.',
   vitals:[['Temperature','8310-5',100.9,'[degF]','°F'],['Blood pressure','85354-9',[151,92],'mm[Hg]','mmHg'],['Heart rate','8867-4',104,'/min','bpm'],['Respiratory rate','9279-1',18,'/min','/min'],['Oxygen saturation','59408-5',97,'%','%'],['Glucose, point of care','2339-0',287,'mg/dL','mg/dL'],['Pain score','72514-3',6,'{score}','/10']],
   exam:'12 × 8 cm area of redness and warmth on the left anterior shin around a healing scrape. No fluctuance, crepitus or streaking. Pulses normal.',
   dx:[dx('L03.116','Cellulitis of left lower limb'),dx('E11.65','Type 2 diabetes mellitus with hyperglycemia'),dx('Z59.01','Sheltered homelessness'),dx('Z23','Encounter for immunization')],
   procs:[['99284','Emergency department visit, moderate MDM'],['73590','Radiologic exam; tibia and fibula, 2 views'],['87070','Culture, bacterial; any other source except urine, blood or stool'],['82962','Glucose, blood by glucose monitoring device'],['90715','Tdap vaccine, 7 years or older, IM'],['90471','Immunization administration, first vaccine']],
   plan:['Cephalexin 500 mg four times daily for 7 days.','Keep the leg raised when resting; outline of redness drawn on skin.','Return right away for spreading redness, fever over 101 °F, or confusion.','Follow up with primary care within 1 week (appointment made for 12/05).','Shelter case manager notified, with consent, for wound-care supplies.'],
   meds:[['Cephalexin 500 mg capsule','1 capsule by mouth 4 times daily for 7 days','309114']],disposition:'Discharged to shelter (Riverside Community Outreach)'}},
 {id:'r2',title:'Imaging report: X-ray, left lower leg',facility:'Riverside Health',date:'11/28/2026',iso:'2026-11-28',type:'Imaging reports',patient:'Kayla Lee',clinician:'Read by Dr. Henry Osei, MD (Radiology)',
  detail:'Soft tissue swelling only. No gas, bone infection or fracture.',
  info:{kind:'imaging',cpt:['73590','Radiologic examination; tibia and fibula, 2 views'],loinc:['18748-4','Diagnostic imaging study'],issued:'2026-11-28T21:40:00-06:00',
   indication:'Left leg cellulitis in a patient with diabetes. Rule out soft tissue gas or osteomyelitis.',
   findings:['Soft tissue swelling over the anterior mid tibia.','No subcutaneous gas or radiopaque foreign body.','No periosteal reaction, cortical erosion or fracture.','Joint spaces preserved.'],
   impression:'Soft tissue swelling compatible with cellulitis. No radiographic evidence of osteomyelitis or soft tissue gas.'}},
 {id:'r8',title:'Allergies',facility:'Riverside Health',date:'11/28/2026',iso:'2026-11-28',type:'Allergies',patient:'Kayla Lee',clinician:'Confirmed by Dr. Alicia Moreno, MD',
  detail:'Penicillin: hives (2009), low risk. Tolerated cephalexin in 11/2026.',
  info:{kind:'allergy',rows:[['Penicillin','91936005','Allergy to penicillin','Hives','126485001','low','2009','Mild hives as a teenager. Took cephalexin 11/2026 with no reaction.']]}}
];
/* other sample patients (smaller record sets) */
const otherRecords={
 'Maria Gonzalez':[
  {id:'m1',title:'Visit summary: blood pressure follow-up',facility:'Harbor Community Clinic',date:'11/14/2026',iso:'2026-11-14',type:'Visit summaries',patient:'Maria Gonzalez',clinician:'Dr. Ruth Feld, MD',detail:'Blood pressure improved on amlodipine. Shingles vaccine dose 2 given.',
   info:{kind:'visit',cls:'AMB',start:'2026-11-14T13:00:00-06:00',end:'2026-11-14T13:30:00-06:00',reason:'Blood pressure follow-up.',vitals:[['Blood pressure','85354-9',[134,82],'mm[Hg]','mmHg'],['Heart rate','8867-4',72,'/min','bpm']],exam:'Heart and lungs normal. No ankle swelling.',
    dx:[dx('I10','Essential (primary) hypertension'),dx('Z23','Encounter for immunization')],procs:[['99213','Office or other outpatient visit, established patient, low MDM'],['90750','Zoster vaccine recombinant, adjuvanted, IM'],['90471','Immunization administration, first vaccine']],
    plan:['Continue amlodipine 5 mg daily.','Recheck in 3 months.'],meds:[['Amlodipine 5 mg tablet','1 tablet by mouth once daily','197361']]}},
  {id:'m2',title:'Lab results: lipid panel',facility:'Harbor Community Clinic',date:'11/14/2026',iso:'2026-11-14',type:'Lab results',patient:'Maria Gonzalez',clinician:'Ordered by Dr. Ruth Feld, MD',detail:'Cholesterol within goal.',
   info:{kind:'labs',collected:'2026-11-14T13:20:00-06:00',specimen:'Blood (venous)',panels:[{name:'Lipid panel',loinc:'24331-1',cpt:'80061',rows:[['Total cholesterol','2093-3',184,'mg/dL','<200','','Cholesterol [Mass/volume] in Serum or Plasma'],['HDL cholesterol','2085-9',58,'mg/dL','≥50','','Cholesterol in HDL [Mass/volume] in Serum or Plasma'],['LDL cholesterol (calculated)','13457-7',98,'mg/dL','<100','','Cholesterol in LDL [Mass/volume] in Serum or Plasma by calculation'],['Triglycerides','2571-8',140,'mg/dL','<150','','Triglyceride [Mass/volume] in Serum or Plasma']]}]}},
  {id:'m3',title:'Immunization record',facility:'Harbor Community Clinic',date:'11/14/2026',iso:'2026-11-14',type:'Immunizations',patient:'Maria Gonzalez',clinician:'Harbor Community Clinic',detail:'Shingles vaccine series complete.',
   info:{kind:'imm',rows:[['Zoster recombinant (dose 2 of 2)','2026-11-14','LD','Left deltoid','ZR2610-A','187','90750','Harbor Community Clinic'],['Zoster recombinant (dose 1 of 2)','2026-07-10','LD','Left deltoid','ZR2605-C','187','90750','Harbor Community Clinic']]}}],
 'Samuel Okoro':[
  {id:'s1',title:'Lab results: complete blood count',facility:'St. Clare Regional',date:'11/20/2026',iso:'2026-11-20',type:'Lab results',patient:'Samuel Okoro',clinician:'Ordered by Dr. Mei Lin, MD',detail:'Mild anemia (hemoglobin 12.6 g/dL).',
   info:{kind:'labs',collected:'2026-11-20T08:15:00-06:00',specimen:'Blood (venous)',panels:[{name:'CBC with automated differential',loinc:'57021-8',cpt:'85025',rows:[['White blood cells','6690-2',6.1,'10*3/uL','4.0–11.0','','Leukocytes [#/volume] in Blood by Automated count'],['Red blood cells','789-8',4.3,'10*6/uL','4.5–5.9','L','Erythrocytes [#/volume] in Blood by Automated count'],['Hemoglobin','718-7',12.6,'g/dL','13.5–17.5','L','Hemoglobin [Mass/volume] in Blood'],['Hematocrit','4544-3',38.1,'%','41–53','L','Hematocrit [Volume Fraction] of Blood by Automated count'],['Platelets','777-3',245,'10*3/uL','150–400','','Platelets [#/volume] in Blood by Automated count']]}]}},
  {id:'s2',title:'Immunization record',facility:'St. Clare Regional',date:'11/20/2026',iso:'2026-11-20',type:'Immunizations',patient:'Samuel Okoro',clinician:'St. Clare Regional',detail:'Tdap and influenza up to date.',
   info:{kind:'imm',rows:[['Influenza, 2026–27 (IIV3, preservative free)','2026-11-20','LD','Left deltoid','FL2610-D','140','90656','St. Clare Regional'],['Tdap','2021-05-04','RD','Right deltoid','TD2104-A','115','90715','St. Clare Regional']]}}],
 'Linh Tran':[
  {id:'l1',title:'Visit summary: urgent care',facility:'Mercy General Hospital',date:'10/30/2026',iso:'2026-10-30',type:'Visit summaries',patient:'Linh Tran',clinician:'Dr. Owen Hart, MD',detail:'Acute bronchitis. Supportive care.',
   info:{kind:'visit',cls:'AMB',start:'2026-10-30T17:10:00-05:00',end:'2026-10-30T17:45:00-05:00',reason:'Cough for 6 days.',vitals:[['Temperature','8310-5',99.0,'[degF]','°F'],['Oxygen saturation','59408-5',98,'%','%']],exam:'Scattered wheezes, no crackles.',
    dx:[dx('J20.9','Acute bronchitis, unspecified')],procs:[['99203','Office or other outpatient visit, new patient, low MDM']],plan:['Rest and fluids.','Return if short of breath.'],meds:[['Benzonatate 100 mg capsule','1 capsule by mouth up to 3 times daily as needed','197388']]}}],
 'Amara Okafor':[
  {id:'a1',title:'Lab results: lipid panel',facility:'Riverside Health',date:'11/18/2026',iso:'2026-11-18',type:'Lab results',patient:'Amara Okafor',clinician:'Ordered by Dr. Patel',detail:'LDL 162 mg/dL (high).',
   info:{kind:'labs',collected:'2026-11-18T09:00:00-06:00',specimen:'Blood (venous)',panels:[{name:'Lipid panel',loinc:'24331-1',cpt:'80061',rows:[['Total cholesterol','2093-3',248,'mg/dL','<200','H','Cholesterol [Mass/volume] in Serum or Plasma'],['LDL cholesterol (calculated)','13457-7',162,'mg/dL','<100','H','Cholesterol in LDL [Mass/volume] in Serum or Plasma by calculation'],['HDL cholesterol','2085-9',52,'mg/dL','≥50','','Cholesterol in HDL [Mass/volume] in Serum or Plasma'],['Triglycerides','2571-8',170,'mg/dL','<150','H','Triglyceride [Mass/volume] in Serum or Plasma']]}]}}]
};
const PEOPLE={'Kayla Lee':PT,
 'Maria Gonzalez':{id:'maria-gonzalez',first:'Maria',last:'Gonzalez',dob:'1964-11-23',sex:'female',mrn:'HC-0031877',phone:'507-555-0188',addr:{line:['1420 7th St NW'],city:'Rochester',state:'MN',zip:'55901',use:'home'}},
 'Samuel Okoro':{id:'samuel-okoro',first:'Samuel',last:'Okoro',dob:'1997-05-02',sex:'male',mrn:'SC-0099120',phone:'507-555-0116',addr:{line:['88 Elton Hills Dr NW'],city:'Rochester',state:'MN',zip:'55901',use:'home'}},
 'Linh Tran':{id:'linh-tran',first:'Linh',last:'Tran',dob:'1981-02-14',sex:'female',mrn:'MG-0045521',phone:'507-555-0173',addr:{line:['501 W Center St'],city:'Rochester',state:'MN',zip:'55902',use:'home'}},
 'Amara Okafor':{id:'amara-okafor',first:'Amara',last:'Okafor',dob:'1975-07-22',sex:'female',mrn:'RH-0051940',phone:'507-555-0131',addr:{line:['2210 Marion Rd SE'],city:'Rochester',state:'MN',zip:'55904',use:'home'}}};
const personFor=name=>PEOPLE[name]||(()=>{const [f,...l]=String(name||'Patient').split(' ');return {id:String(name||'patient').toLowerCase().replace(/[^a-z0-9]+/g,'-'),first:f,last:l.join(' ')||'—',dob:null,sex:'unknown',mrn:null}})();
const problemList=()=>[['E11.65','Type 2 diabetes mellitus with hyperglycemia'],['I10','Essential (primary) hypertension'],['E78.5','Hyperlipidemia, unspecified'],['F17.210','Nicotine dependence, cigarettes, uncomplicated'],['Z59.01','Sheltered homelessness'],['L03.116','Cellulitis of left lower limb (resolving)']];

/* ---------- standards: FHIR R4 + HL7 v2.5.1 ---------- */
const SYS={icd:'http://hl7.org/fhir/sid/icd-10-cm',cpt:'http://www.ama-assn.org/go/cpt',loinc:'http://loinc.org',rx:'http://www.nlm.nih.gov/research/umls/rxnorm',cvx:'http://hl7.org/fhir/sid/cvx',sct:'http://snomed.info/sct',ucum:'http://unitsofmeasure.org'};
const uuid=s=>{let h=[0x811c9dc5,0x01000193,0x9e3779b9,0x85ebca6b];for(const ch of s)for(let i=0;i<4;i++)h[i]=Math.imul(h[i]^ch.charCodeAt(0),16777619+i*2)>>>0;const x=h.map(n=>n.toString(16).padStart(8,'0')).join('');return `${x.slice(0,8)}-${x.slice(8,12)}-4${x.slice(13,16)}-a${x.slice(17,20)}-${x.slice(20,32)}`};
const cc=(system,code,display,text)=>({coding:[{system,code,display}],...(text?{text}:{})});
const isoOf=r=>r.iso||(()=>{const [m,d,y]=String(r.date).split('/');return y?`${y}-${m}-${d}`:'2026-01-01'})();
function fhirPatient(p){const res={resourceType:'Patient',id:p.id,meta:{profile:['http://hl7.org/fhir/us/core/StructureDefinition/us-core-patient']},
 identifier:p.mrn?[{use:'usual',type:cc('http://terminology.hl7.org/CodeSystem/v2-0203','MR','Medical record number'),system:'urn:example:opal:mrn',value:p.mrn}]:undefined,
 name:[{use:'official',family:p.last,given:[p.first,...(p.middle?[p.middle]:[])]}],gender:p.sex,birthDate:p.dob||undefined,
 telecom:p.phone?[{system:'phone',value:p.phone,use:'mobile'}]:undefined,
 address:p.addr?[{use:p.addr.use||'home',line:p.addr.line,city:p.addr.city,state:p.addr.state,postalCode:p.addr.zip,country:'US'}]:undefined,
 communication:p.lang?[{language:cc('urn:ietf:bcp:47','en','English')}]:undefined};return JSON.parse(JSON.stringify(res))}
function toFHIR(r,pIn){const p=pIn||personFor(r.patient),i=r.info||{},pref=`urn:uuid:${uuid(p.id)}`,out=[],ent=(res,key)=>{const id=uuid(p.id+r.id+key);res.id=id;out.push({fullUrl:`urn:uuid:${id}`,resource:res});return `urn:uuid:${id}`};
 const subj={reference:pref,display:`${p.first} ${p.last}`},day=isoOf(r);
 out.push({fullUrl:pref,resource:{...fhirPatient(p),id:uuid(p.id)}});
 const org=ent({resourceType:'Organization',name:r.facility,active:true},'org');
 const obsQ=(label,loinc,val,unit,key,extra={})=>({resourceType:'Observation',status:'final',category:[cc('http://terminology.hl7.org/CodeSystem/observation-category',extra.cat||'laboratory',extra.cat==='vital-signs'?'Vital Signs':'Laboratory')],code:cc(SYS.loinc,loinc,extra.long||label,label),subject:subj,...extra.ctx,
  effectiveDateTime:extra.when,...(Array.isArray(val)?{component:[{code:cc(SYS.loinc,'8480-6','Systolic blood pressure'),valueQuantity:{value:val[0],unit:'mmHg',system:SYS.ucum,code:'mm[Hg]'}},{code:cc(SYS.loinc,'8462-4','Diastolic blood pressure'),valueQuantity:{value:val[1],unit:'mmHg',system:SYS.ucum,code:'mm[Hg]'}}]}:{valueQuantity:{value:val,unit:extra.show||unit,system:SYS.ucum,code:unit}}),
  ...(extra.range?{referenceRange:[{text:extra.range}]}:{}),...(extra.flag?{interpretation:[cc('http://terminology.hl7.org/CodeSystem/v3-ObservationInterpretation',extra.flag,{H:'High',L:'Low',N:'Normal'}[extra.flag])]}:{})});
 if(i.kind==='visit'){const enc=ent({resourceType:'Encounter',meta:{profile:['http://hl7.org/fhir/us/core/StructureDefinition/us-core-encounter']},status:'finished',class:{system:'http://terminology.hl7.org/CodeSystem/v3-ActCode',code:i.cls,display:i.cls==='EMER'?'emergency':'ambulatory'},
   type:[cc(SYS.cpt,i.procs[0][0],i.procs[0][1])],subject:subj,participant:[{individual:{display:r.clinician}}],period:{start:i.start,end:i.end},reasonCode:[{text:i.reason}],serviceProvider:{reference:org,display:r.facility},
   ...(i.disposition?{hospitalization:{dischargeDisposition:{text:i.disposition}}}:{})},'enc');
  const ctx={encounter:{reference:enc}},diag=[];
  i.dx.forEach((d,k)=>{const ref=ent({resourceType:'Condition',meta:{profile:['http://hl7.org/fhir/us/core/StructureDefinition/us-core-condition-encounter-diagnosis']},clinicalStatus:cc('http://terminology.hl7.org/CodeSystem/condition-clinical','active','Active'),verificationStatus:cc('http://terminology.hl7.org/CodeSystem/condition-ver-status','confirmed','Confirmed'),category:[cc('http://terminology.hl7.org/CodeSystem/condition-category','encounter-diagnosis','Encounter Diagnosis')],code:cc(SYS.icd,d.c,d.d),subject:subj,...ctx,recordedDate:i.start},'dx'+k);diag.push({condition:{reference:ref},rank:k+1})});
  out.find(e=>e.fullUrl===enc).resource.diagnosis=diag;
  i.vitals.forEach(([l,lo,v,u,show],k)=>ent(obsQ(l,lo,v,u,'v'+k,{cat:lo==='2339-0'?'laboratory':lo==='72514-3'?'survey':'vital-signs',ctx,when:i.start,show}),'v'+k));
  i.procs.forEach(([c,d],k)=>ent({resourceType:'Procedure',status:'completed',code:cc(SYS.cpt,c,d),subject:subj,...ctx,performedDateTime:i.start},'p'+k));
  i.meds.forEach(([m,sig,rx],k)=>ent({resourceType:'MedicationRequest',status:i.cls==='EMER'?'completed':'active',intent:'order',medicationCodeableConcept:cc(SYS.rx,rx,m,m),subject:subj,...ctx,authoredOn:i.start,requester:{display:r.clinician},dosageInstruction:[{text:sig}]},'m'+k));
  ent({resourceType:'DocumentReference',status:'current',type:cc(SYS.loinc,'34133-9','Summary of episode note'),subject:subj,date:i.end+'',context:{encounter:[{reference:enc}]},description:r.title,content:[{attachment:{contentType:'text/plain',title:r.title}}]},'doc')}
 else if(i.kind==='labs'){i.panels.forEach((pn,k)=>{const res=pn.rows.map((row,j)=>ent(obsQ(row[0],row[1],row[2],row[3],`o${k}.${j}`,{when:i.collected,range:`${row[4]} ${row[3]==='%'?'%':row[3].replace('{1.73_m2}','1.73 m²').replace('10*3/uL','K/µL').replace('10*6/uL','M/µL')}`,flag:row[5]||'N',long:row[6],show:row[3].replace('{1.73_m2}','1.73m2')}),`o${k}.${j}`));
   ent({resourceType:'DiagnosticReport',meta:{profile:['http://hl7.org/fhir/us/core/StructureDefinition/us-core-diagnosticreport-lab']},status:'final',category:[cc('http://terminology.hl7.org/CodeSystem/v2-0074','LAB','Laboratory')],
    code:{coding:[{system:SYS.loinc,code:pn.loinc,display:pn.name},...pn.cpt.split(', ').map(c=>({system:SYS.cpt,code:c}))],text:pn.name},subject:subj,effectiveDateTime:i.collected,issued:`${day}T08:00:00-06:00`,performer:[{reference:org,display:r.facility}],result:res.map(x=>({reference:x}))},'dr'+k)});
  if(i.note)out[out.length-1].resource.conclusion=i.note}
 else if(i.kind==='micro'){const g=ent({resourceType:'Observation',status:'final',category:[cc('http://terminology.hl7.org/CodeSystem/observation-category','laboratory','Laboratory')],code:cc(SYS.loinc,i.gram[0],'Microscopic observation [Identifier] in Specimen by Gram stain'),subject:subj,effectiveDateTime:i.collected,valueString:i.gram[1]},'gram');
  const sus=i.sus.map(([d,s,mic],k)=>ent({resourceType:'Observation',status:'final',category:[cc('http://terminology.hl7.org/CodeSystem/observation-category','laboratory','Laboratory')],code:{text:`${d} [Susceptibility] by Minimum inhibitory concentration (MIC)`},subject:subj,effectiveDateTime:i.collected,valueString:`MIC ${mic} µg/mL`,interpretation:[cc('http://terminology.hl7.org/CodeSystem/v3-ObservationInterpretation',s,{S:'Susceptible',I:'Intermediate',R:'Resistant'}[s])]},'s'+k));
  const org1=ent({resourceType:'Observation',status:'final',category:[cc('http://terminology.hl7.org/CodeSystem/observation-category','laboratory','Laboratory')],code:cc(SYS.loinc,i.loinc,i.test),subject:subj,effectiveDateTime:i.collected,valueCodeableConcept:cc(SYS.sct,i.organism[0],i.organism[1],`${i.organism[1]} (${i.organism[2]})`),hasMember:sus.map(x=>({reference:x}))},'org1');
  const sp=ent({resourceType:'Specimen',type:cc(SYS.sct,'258505006','Skin lesion swab'),subject:subj,collection:{collectedDateTime:i.collected,bodySite:{text:'Left lower leg'}},note:[{text:i.specimen}]},'spec');
  ent({resourceType:'DiagnosticReport',meta:{profile:['http://hl7.org/fhir/us/core/StructureDefinition/us-core-diagnosticreport-lab']},status:'final',category:[cc('http://terminology.hl7.org/CodeSystem/v2-0074','MB','Microbiology')],code:{coding:[{system:SYS.loinc,code:i.loinc,display:i.test},...i.cpt.map(([c,d])=>({system:SYS.cpt,code:c,display:d}))],text:i.test},subject:subj,effectiveDateTime:i.collected,issued:`${day}T11:20:00-06:00`,performer:[{reference:org,display:r.facility}],specimen:[{reference:sp}],result:[{reference:g},{reference:org1}],conclusion:`${i.organism[1]}, ${i.organism[2].toLowerCase()}.`},'dr')}
 else if(i.kind==='imaging'){ent({resourceType:'DiagnosticReport',meta:{profile:['http://hl7.org/fhir/us/core/StructureDefinition/us-core-diagnosticreport-note']},status:'final',category:[cc(SYS.loinc,'LP29684-5','Radiology')],code:{coding:[{system:SYS.loinc,code:i.loinc[0],display:i.loinc[1]},{system:SYS.cpt,code:i.cpt[0],display:i.cpt[1]}],text:r.title},subject:subj,effectiveDateTime:i.issued,issued:i.issued,performer:[{display:r.clinician.replace('Read by ','')}],conclusion:i.impression,presentedForm:[{contentType:'text/plain',title:r.title}]},'dr');
  out[out.length-1].resource.presentedForm[0].data=btoa(unescape(encodeURIComponent(`INDICATION: ${i.indication}\nFINDINGS: ${i.findings.join(' ')}\nIMPRESSION: ${i.impression}`)))}
 else if(i.kind==='meds'){i.rows.forEach(([m,sig,rx,st,start,by],k)=>ent({resourceType:'MedicationRequest',meta:{profile:['http://hl7.org/fhir/us/core/StructureDefinition/us-core-medicationrequest']},status:st,intent:'order',medicationCodeableConcept:cc(SYS.rx,rx,m,m),subject:subj,authoredOn:start,requester:{display:by},dosageInstruction:[{text:sig}]},'m'+k))}
 else if(i.kind==='imm'){i.rows.forEach(([v,d,site,siteTxt,lot,cvx,cpt,where],k)=>ent({resourceType:'Immunization',meta:{profile:['http://hl7.org/fhir/us/core/StructureDefinition/us-core-immunization']},status:'completed',vaccineCode:{coding:[{system:SYS.cvx,code:cvx,display:v},{system:SYS.cpt,code:cpt}],text:v},patient:subj,occurrenceDateTime:d,primarySource:k===0,lotNumber:lot,
  site:cc('http://terminology.hl7.org/CodeSystem/v3-ActSite',site,siteTxt),route:cc('http://terminology.hl7.org/CodeSystem/v3-RouteOfAdministration','IM','Injection, intramuscular'),location:{display:where}},'i'+k))}
 else if(i.kind==='allergy'){i.rows.forEach(([s,sct,sctd,rx,rxs,crit,onset,note],k)=>ent({resourceType:'AllergyIntolerance',meta:{profile:['http://hl7.org/fhir/us/core/StructureDefinition/us-core-allergyintolerance']},clinicalStatus:cc('http://terminology.hl7.org/CodeSystem/allergyintolerance-clinical','active','Active'),verificationStatus:cc('http://terminology.hl7.org/CodeSystem/allergyintolerance-verification','confirmed','Confirmed'),type:'allergy',category:['medication'],criticality:crit,code:cc(SYS.sct,sct,sctd,s),patient:subj,onsetDateTime:onset,recordedDate:day,reaction:[{manifestation:[cc(SYS.sct,rxs,rx==='Hives'?'Urticaria':rx,rx)],severity:'mild'}],note:[{text:note}]},'a'+k))}
 return {resourceType:'Bundle',id:uuid('bundle'+p.id+r.id),meta:{lastUpdated:`${day}T12:00:00-06:00`},type:'collection',timestamp:`${day}T12:00:00-06:00`,entry:out}}
function toFHIRAll(recs,p){const b={resourceType:'Bundle',id:uuid('all'+(p?.id||'x')+recs.map(r=>r.id).join()),type:'collection',timestamp:new Date().toISOString(),entry:[]},seen=new Set();
 recs.forEach(r=>toFHIR(r,p).entry.forEach(e=>{if(!seen.has(e.fullUrl)){seen.add(e.fullUrl);b.entry.push(e)}}));return b}
/* HL7 v2.5.1 */
const e7=s=>String(s??'').replace(/\\/g,'\\E\\').replace(/\|/g,'\\F\\').replace(/\^/g,'\\S\\').replace(/&/g,'\\T\\').replace(/~/g,'\\R\\').replace(/\r?\n/g,' ');
const ts7=s=>String(s||'').replace(/[-:T]/g,'').replace(/(\d{14}).*?([+-]\d{4})?$/,'$1').slice(0,14)+(String(s).match(/([+-]\d\d):?(\d\d)$/)?String(s).match(/([+-]\d\d):?(\d\d)$/).slice(1).join(''):'');
const d7=s=>String(s||'').replace(/-/g,'').slice(0,8);
function toHL7(r,pIn){const p=pIn||personFor(r.patient),i=r.info||{},day=isoOf(r),fac=e7(r.facility).toUpperCase().replace(/[^A-Z0-9]+/g,'_').slice(0,20),id=uuid(r.id+p.id).slice(0,8).toUpperCase();
 const type={visit:'ADT^A08^ADT_A01',labs:'ORU^R01^ORU_R01',micro:'ORU^R01^ORU_R01',imaging:'ORU^R01^ORU_R01',meds:'RDE^O11^RDE_O11',imm:'VXU^V04^VXU_V04',allergy:'ADT^A08^ADT_A01'}[i.kind]||'ADT^A08^ADT_A01';
 const L=[`MSH|^~\\&|OPAL|PATHCHECK|${fac}|${fac}|${d7(day)}120000-0600||${type}|OPAL${id}|P|2.5.1`];
 if(/^ADT/.test(type))L.push(`EVN|A08|${d7(day)}120000-0600`);
 const ph=p.phone?p.phone.replace(/\D/g,''):'';
 L.push(`PID|1||${e7(p.mrn||p.id)}^^^${fac}^MR||${e7(p.last)}^${e7(p.first)}${p.middle?'^'+e7(p.middle):''}||${d7(p.dob)}|${{female:'F',male:'M'}[p.sex]||'U'}|||${p.addr?`${e7(p.addr.line.slice(-1)[0])}^${e7(p.addr.line.length>1?p.addr.line[0]:'')}^${e7(p.addr.city)}^${p.addr.state}^${p.addr.zip}^USA^${p.addr.use==='temp'?'C':'H'}`:''}||${ph?`^PRN^PH^^1^${ph.slice(0,3)}^${ph.slice(3)}`:''}`);
 const obx=(n,vt,id,val,u,rg,fl,when)=>`OBX|${n}|${vt}|${id}||${val}|${u||''}|${rg||''}|${fl||''}|||F|||${ts7(when)}`;
 if(i.kind==='visit'){L.push(`PV1|1|${i.cls==='EMER'?'E':'O'}|${fac}||||^${e7(r.clinician.replace(/ \(.*\)/,''))}||||||||||||${id}|||||||||||||||||${i.disposition?'01':''}||||||||${ts7(i.start)}|${ts7(i.end)}`);
  i.vitals.forEach(([l,lo,v,u],k)=>{if(Array.isArray(v)){L.push(obx(L.filter(x=>x.startsWith('OBX')).length+1,'NM',`8480-6^Systolic blood pressure^LN`,v[0],'mm[Hg]^mmHg^UCUM','','',i.start));L.push(obx(L.filter(x=>x.startsWith('OBX')).length+1,'NM',`8462-4^Diastolic blood pressure^LN`,v[1],'mm[Hg]^mmHg^UCUM','','',i.start))}else L.push(obx(L.filter(x=>x.startsWith('OBX')).length+1,'NM',`${lo}^${e7(l)}^LN`,v,`${e7(u)}^${e7(u)}^UCUM`,'','',i.start))});
  i.dx.forEach((d,k)=>L.push(`DG1|${k+1}||${d.c}^${e7(d.d)}^I10C||${ts7(i.start)}|${k===0?'A':'W'}`));
  i.procs.forEach(([c,d],k)=>L.push(`PR1|${k+1}||${c}^${e7(d)}^C4||${ts7(i.start)}`))}
 else if(i.kind==='labs'){L.push(`PV1|1|O`);i.panels.forEach((pn,k)=>{L.push(`ORC|RE|${id}-${k+1}|${id}-${k+1}F`);L.push(`OBR|${k+1}|${id}-${k+1}|${id}-${k+1}F|${pn.loinc}^${e7(pn.name)}^LN^${pn.cpt.split(', ')[0]}^${e7(pn.name)}^C4|||${ts7(i.collected)}|||||||||^${e7(r.clinician.replace('Ordered by ',''))}||||||${d7(day)}0800-0600|||F`);
   pn.rows.forEach((row,j)=>L.push(obx(j+1,'NM',`${row[1]}^${e7(row[0])}^LN`,row[2],`${e7(row[3])}^${e7(row[3])}^UCUM`,e7(row[4]),row[5]||'N',i.collected)))})}
 else if(i.kind==='micro'){L.push(`PV1|1|E`,`ORC|RE|${id}|${id}F`,`OBR|1|${id}|${id}F|${i.loinc}^${e7(i.test)}^LN^${i.cpt[0][0]}^${e7(i.cpt[0][1])}^C4|||${ts7(i.collected)}||||||||${e7(i.specimen)}|^${e7(r.clinician.replace('Ordered by ',''))}||||||${d7(day)}1120-0600|||F`);
  L.push(obx(1,'ST',`${i.gram[0]}^Microscopic observation [Identifier] in Specimen by Gram stain^LN`,e7(i.gram[1]),'','','',i.collected));
  L.push(obx(2,'CWE',`${i.loinc}^${e7(i.test)}^LN`,`${i.organism[0]}^${e7(i.organism[1])}^SCT`,'','','A',i.collected).replace(/\|\|\|F\|/,'|||F|'));
  i.sus.forEach(([d,s,mic],k)=>L.push(obx(k+3,'SN',`^${e7(d)} [Susceptibility] by MIC`,`${mic.startsWith('≤')?'<=':''}^${mic.replace('≤','')}`,'ug/mL^ug/mL^UCUM','',s,i.collected)))}
 else if(i.kind==='imaging'){L.push(`PV1|1|E`,`ORC|RE|${id}|${id}F`,`OBR|1|${id}|${id}F|${i.loinc[0]}^${e7(i.loinc[1])}^LN^${i.cpt[0]}^${e7(i.cpt[1])}^C4|||${ts7(i.issued)}|||||||||^${e7(r.clinician.replace('Read by ',''))}||||||${ts7(i.issued)}|||F`);
  [['Indication',i.indication],...i.findings.map(f=>['Findings',f]),['Impression',i.impression]].forEach(([k,t],n)=>L.push(obx(n+1,'TX',`18748-4^${k}^LN`,e7(`${k.toUpperCase()}: ${t}`),'','','',i.issued)))}
 else if(i.kind==='meds'){L.push(`PV1|1|O`);i.rows.forEach(([m,sig,rx,st,start,by],k)=>{L.push(`ORC|${st==='active'?'NW':'DC'}|${id}-${k+1}|||${st==='active'?'IP':'CM'}||||${d7(start)}|||^${e7(by)}`);L.push(`RXE|^^^${d7(start)}^^R|${rx}^${e7(m)}^RXNORM|1||${e7(m.split(' ').slice(-1)[0])}||^${e7(sig)}`)})}
 else if(i.kind==='imm'){i.rows.forEach(([v,d,site,siteTxt,lot,cvx,cpt,where],k)=>{L.push(`ORC|RE||${id}-${k+1}`);L.push(`RXA|0|1|${d7(d)}|${d7(d)}|${cvx}^${e7(v)}^CVX^${cpt}^${e7(v)}^CPT|0.5|mL^mL^UCUM||${k===0?'00^New immunization record^NIP001':'01^Historical information - source unspecified^NIP001'}||^^^${e7(where).slice(0,40)}||||${e7(lot)}|||CP|A`);L.push(`RXR|C28161^Intramuscular^NCIT|${site}^${e7(siteTxt)}^HL70163`)})}
 else if(i.kind==='allergy'){L.push(`PV1|1|O`);i.rows.forEach(([s,sct,sctd,rx,rxs,crit,onset],k)=>L.push(`AL1|${k+1}|DA^Drug allergy^HL70127|${sct}^${e7(sctd)}^SCT|${crit==='high'?'SV':'MI'}^${crit==='high'?'Severe':'Mild'}^HL70128|${e7(rx)}|${onset}0101`))}
 return L.join('\r')}
