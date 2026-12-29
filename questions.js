const WARDS = [
  { id: 'all', name: 'All Wards', icon: '🏥', boss: 'Grand Rounds Chief', bossIcon: '👑' },
  { id: 'ovary_gtd', name: 'Ovary & GTD', icon: '🥚', boss: 'Cystic Colossus', bossIcon: '👾' },
  { id: 'uterus_cervix_sti', name: 'Uterus, Cervix & STIs', icon: '🧬', boss: 'Pelvic Warden', bossIcon: '🐉' },
  { id: 'breast_benign', name: 'Benign Breast & Inflammation', icon: '🩺', boss: 'Stromal Phantom', bossIcon: '👻' },
  { id: 'breast_ca', name: 'Breast Carcinoma', icon: '🎗️', boss: 'Invasive Sovereign', bossIcon: '🦂' },
  { id: 'male_uro', name: 'Male Genital & Uro', icon: '🔬', boss: 'Testicular Titan', bossIcon: '🗿' }
];

const QUESTIONS = [
  {
    id: 'Q1',
    ward: 'ovary_gtd',
    q: 'A 48-year-old woman has noted a small amount of irregular vaginal bleeding for the past 2 months. Endometrial biopsy revealed endometrial hyperplasia. An abdominal ultrasound revealed a solid right ovarian mass. Which of the following neoplasms is this woman most likely to have?',
    opts: ['Thecoma', 'Choriocarcinoma', 'Sertoli-Leydig cell tumour', 'Krukenberg tumour', 'Cystadenocarcinoma'],
    ans: 0,
    buzz: 'endometrial hyperplasia',
    pearl: 'Thecoma is an estrogen-secreting ovarian sex cord–stromal tumor causing endometrial hyperplasia and abnormal uterine bleeding.'
  },
  {
    id: 'Q2',
    ward: 'uterus_cervix_sti',
    q: 'A 36-year-old woman has had episodes of lower abdominal and pelvic pain for the past 10 years. Laparoscopy revealed 0.2 to 0.5 cm brown lesions located over the serosal surfaces of the uterus, fallopian tubes, and appendix. Which of the following microscopic findings is most likely to be present in these lesions?',
    opts: ['Endometrial glands and stroma', 'Mesothelioma', 'Metastatic carcinoma', 'Small capillary proliferation', 'Caseating granulomas'],
    ans: 0,
    buzz: 'brown lesions located over the serosal surfaces',
    pearl: 'Endometriosis presents with ectopic endometrial glands and stroma outside the uterus, forming dark brown/red-blue serosal implants.'
  },
  {
    id: 'Q3',
    ward: 'ovary_gtd',
    q: 'A 47-year-old has a 10 cm fluid-filled cystic mass in the right ovary. Cytologic examination of clear fluid aspirated from the mass reveals clusters of malignant epithelial cells surrounding psammoma bodies. Which of the following neoplasms is she most likely to have?',
    opts: ['Endometrial adenocarcinoma', 'Ovarian serous cystadenocarcinoma', 'Mesothelioma', 'Ovarian mature cystic teratoma', 'Adenocarcinoma of fallopian tube'],
    ans: 1,
    buzz: 'psammoma bodies',
    pearl: 'Ovarian serous cystadenocarcinoma classically features watery fluid and concentric calcified psammoma bodies.'
  },
  {
    id: 'Q4',
    ward: 'uterus_cervix_sti',
    q: 'A 30-year-old infertile woman has had episodic lower abdominal and pelvic pain for 2 years. A Pap smear shows only a few trichomonads and no dysplastic cells. A laparoscopy revealed the presence of several blue to red 0.2 to 0.4 cm slightly raised lesions scattered on the pelvic peritoneum and broad ligaments. Which of the following is the most likely diagnosis?',
    opts: ['Metastatic adenocarcinoma', 'Neisseria gonorrhoeae infection', 'Endometriosis', 'Candidiasis'],
    ans: 2,
    buzz: 'blue to red 0.2 to 0.4 cm slightly raised lesions',
    pearl: 'Infertility, chronic pelvic pain, and bluish-red ("powder-burn") peritoneal nodules are classic for endometriosis.'
  },
  {
    id: 'Q5',
    ward: 'uterus_cervix_sti',
    q: 'A 55-year-old woman had a simple hysterectomy performed 25 years before. Now, there is a 9 cm mass involving her left ovary. Microscopic examination reveals malignant glands resembling endometrial glands. What pathologic abnormality was her hysterectomy specimen most likely to have shown?',
    opts: ['Endometriosis', 'Adenomyosis', 'Malignant mixed Mullerian tumour', 'Chronic endometritis', 'Endometrial hyperplasia'],
    ans: 0,
    buzz: 'malignant glands resembling endometrial glands',
    pearl: 'Ovarian endometrioid adenocarcinoma commonly arises in a background of ovarian/pelvic endometriosis.'
  },
  {
    id: 'Q6',
    ward: 'ovary_gtd',
    q: 'A 62-year-old woman has abnormal uterine bleeding for the past 5 months. Endometrial biopsy shows a well-differentiated endometrial adenocarcinoma. Which of the following ovarian neoplasms is she most likely to have?',
    opts: ['Papillary serous cystadenocarcinoma', 'Krukenberg tumour', 'Mucinous cystadenoma', 'Granulosa cell tumour', 'Immature teratoma'],
    ans: 3,
    buzz: 'well-differentiated endometrial adenocarcinoma',
    pearl: 'Granulosa cell tumor produces excess estrogen, predisposing postmenopausal women to endometrial hyperplasia and adenocarcinoma.'
  },
  {
    id: 'Q7',
    ward: 'ovary_gtd',
    q: 'A 50-year-old woman has irregular unilocular cystic bilateral mass lesions in the region of the ovaries. One is 10 cm and the other is 8 cm in size. Both contain thick sebaceous material. Which of the following types of neoplasm is most likely to be present in this woman?',
    opts: ['Mature cystic teratoma', 'Serous cystadenocarcinoma', 'Endometrioid carcinoma', 'Fibrothecoma', 'Mucinous cystadenoma'],
    ans: 0,
    buzz: 'thick sebaceous material',
    pearl: 'Mature cystic teratoma (dermoid cyst) is lined by skin/ectoderm and filled with thick sebaceous material and hair.'
  },
  {
    id: 'Q8',
    ward: 'uterus_cervix_sti',
    q: 'A 32-year-old female searching for pregnancy for 2 years. She also had painful menstruation for many years. An exploratory laparoscopy revealed multiple red-blue nodules covering the surface of the ovaries and uterine ligaments. These findings are indicative of which of the following?',
    opts: ['Adenomyosis', 'Endometrial hyperplasia', 'Endometriosis', 'Endometritis'],
    ans: 2,
    buzz: 'multiple red-blue nodules',
    pearl: 'Dysmenorrhea + infertility + red-blue ovarian/ligament nodules = endometriosis.'
  },
  {
    id: 'Q9',
    ward: 'ovary_gtd',
    q: 'A 4-year-old female child presents with enlarged breast and bleeding per vagina. U/S revealed ovarian mass. The most likely diagnosis is:',
    opts: ['Polycystic ovary', 'Granulosa cell tumour', 'Papillary serous tumour', 'Endometriosis'],
    ans: 1,
    buzz: 'enlarged breast and bleeding per vagina',
    pearl: 'In young girls, estrogen-secreting granulosa cell tumor causes isosexual precocious puberty.'
  },
  {
    id: 'Q10',
    ward: 'ovary_gtd',
    q: 'Female patient presents with bilateral ovarian masses. Microscopic examination revealed signet ring cells in dense hypercellular stroma. These findings are strongly suggestive of:',
    opts: ['Fatty change', 'Polycystic ovary', 'Krukenberg tumour', 'Granulosa cell tumour'],
    ans: 2,
    buzz: 'signet ring cells',
    pearl: 'Krukenberg tumor is a bilateral ovarian metastasis (typically from gastric carcinoma) showing mucin-filled signet-ring cells.'
  },
  {
    id: 'Q11',
    ward: 'ovary_gtd',
    q: 'A 48-year-old female has noted a small amount of irregular vaginal bleeding for the past two months. She has a pelvic examination that reveals no cervical lesions, and a Pap smear that shows no abnormal cells. Next, an endometrial biopsy is performed, and there is histologic evidence for endometrial hyperplasia. If an abdominal exploration reveals an ovarian mass in this patient, the mass is most likely to be a (an):',
    opts: ['Mature cystic teratoma', 'Choriocarcinoma', 'Sertoli-Leydig cell tumour', 'Thecoma', 'Krukenberg tumour'],
    ans: 3,
    buzz: 'endometrial hyperplasia',
    pearl: 'Ovarian thecomas secrete estrogen, driving unopposed endometrial proliferation and hyperplasia.'
  },
  {
    id: 'Q12',
    ward: 'ovary_gtd',
    q: 'A 58-year-old female has noted increasing abdominal enlargement for the past year. On physical examination, there is a fluid wave, but no tenderness. Bowel sounds are present. She has no vaginal bleeding. An abdominal ultrasound reveals bilateral 10 and 7 cm adnexal masses. At surgery you find bilateral mass lesions of the ovaries which are unilocular, filled with watery fluid, and covered with papillary excrescences on all surfaces. These masses are most probably:',
    opts: ['Granulosa-theca cell tumours', 'Mature cystic teratomas', 'Fibrosarcoma with metastases', 'Bilateral serous cystadenocarcinomas', 'Clear cell carcinomas'],
    ans: 3,
    buzz: 'papillary excrescences on all surfaces',
    pearl: 'Bilateral ovarian tumors with watery fluid and external/internal papillary excrescences characterize serous cystadenocarcinomas.'
  },
  {
    id: 'Q13',
    ward: 'ovary_gtd',
    q: 'A 62-year-old obese woman presents with abnormal uterine bleeding for several months. This patient has never been pregnant and went through menopause 15 years previously. The physician refers the patient to a gynecologist, who performs an endometrial biopsy, which reveals well-differentiated endometrial adenocarcinoma. Of the following ovarian lesions, which is most likely to be found in this setting?',
    opts: ['Papillary serous cystadenocarcinoma', 'Krukenberg tumour', 'Mucinous cystadenoma', 'Granulosa cell tumour', 'Immature teratoma'],
    ans: 3,
    buzz: 'well-differentiated endometrial adenocarcinoma',
    pearl: 'Granulosa cell tumor secretes estrogen, associating with endometrial hyperplasia and well-differentiated endometrial carcinoma.'
  },
  {
    id: 'Q14',
    ward: 'ovary_gtd',
    q: 'A 61-year-old female has had increasing nausea and vomiting for several months accompanied by a 10 kg weight loss. An upper endoscopy reveals a 3 × 5 cm mass located on the lesser curvature of the stomach. Which of the following ovarian neoplasms is most likely to be present?',
    opts: ['Krukenberg tumour', 'Endometrioid carcinoma', 'Serous cystadenocarcinoma', 'Clear cell carcinoma', 'Mucinous cystadenocarcinoma'],
    ans: 0,
    buzz: 'lesser curvature of the stomach',
    pearl: 'Gastric adenocarcinoma metastasizes transcoelomically/lymphatically to both ovaries as a Krukenberg tumor.'
  },
  {
    id: 'Q15',
    ward: 'ovary_gtd',
    q: 'A 23-year-old woman presents with pelvic pain and is found to have an ovarian mass of the left ovary, measuring 3 cm in diameter. Grossly, the mass consists of multiple cystic spaces. Histologically, these cysts are lined by tall columnar epithelium, with some of the cells being ciliated. Which of the following is the correct diagnosis for this ovarian tumour which histologically recapitulates the histology of the fallopian tube?',
    opts: ['Serous tumour', 'Mucinous tumour', 'Endometrioid tumour', 'Clear cell tumour', 'Brenner tumour'],
    ans: 0,
    buzz: 'recapitulates the histology of the fallopian tube',
    pearl: 'Ovarian serous tumors are lined by ciliated columnar epithelium resembling fallopian tube (tubal) epithelium.'
  },
  {
    id: 'Q16',
    ward: 'ovary_gtd',
    q: 'An 18-year-old girl had a large ovarian tumour. On examination, the tumour was solid, rubbery, with nodular surface and grayish-white cut surface. Sections examined reveal a tumour tissue composed of a vacuolated network, containing microcysts, lined by flattened cells, with perivascular formation. Which of the following substances is most likely to be elevated?',
    opts: ['Oestrogen', 'Androgen', 'Thyroxin', 'Alpha fetoprotein', 'Human chorionic gonadotrophin'],
    ans: 3,
    buzz: 'perivascular formation',
    pearl: 'Microcystic reticular pattern with perivascular (Schiller-Duval) bodies is diagnostic of yolk sac tumor, which elevates AFP.'
  },
  {
    id: 'Q17',
    ward: 'ovary_gtd',
    q: 'A 22-year-old woman passed grape-like masses of tissue per vagina in the 16th week of her first pregnancy. A dilatation and curettage is then performed, yielding about 1000 cc of 0.5 to 1.5 cm fluid-filled vesicles. Microscopic examination of this tissue shows large avascular villi along with trophoblastic proliferation. Which of the following is the best method to employ for her follow-up?',
    opts: ['Chest radiograph', 'Serum beta-HCG', 'Endometrial biopsy', 'Pelvic ultrasound'],
    ans: 1,
    buzz: 'large avascular villi along with trophoblastic proliferation',
    pearl: 'Hydatidiform mole follow-up relies on serial serum β-hCG levels to ensure complete regression and detect persistent trophoblastic disease.'
  },
  {
    id: 'Q18',
    ward: 'ovary_gtd',
    q: 'A 32-year-old pregnant woman goes for a routine prenatal check at 12 weeks. An ultrasound is performed and reveals that no fetus is present, only many cystic areas within the uterus. Which of the following is the most likely diagnosis?',
    opts: ['Invasive mole', 'Partial hydatidiform mole', 'Leiomyomata', 'Choriocarcinoma', 'Complete hydatidiform mole'],
    ans: 4,
    buzz: 'no fetus is present, only many cystic areas',
    pearl: 'Complete hydatidiform mole lacks fetal parts and shows diffuse hydropic villi ("snowstorm" appearance on ultrasound).'
  },
  {
    id: 'Q19',
    ward: 'ovary_gtd',
    q: 'Female patient with positive pregnancy test presents with vaginal bleeding and passage of grape-like masses. Examination reveals increased size of uterus than expected for the date of pregnancy. The most likely diagnosis is:',
    opts: ['Leiomyomata', 'Cervical carcinoma', 'Complete vesicular mole', 'Choriocarcinoma'],
    ans: 2,
    buzz: 'passage of grape-like masses',
    pearl: 'Uterine size greater than dates + bleeding + grape-like vesicles = complete vesicular (hydatidiform) mole.'
  },
  {
    id: 'Q20',
    ward: 'uterus_cervix_sti',
    q: 'A 23-year-old woman goes to the emergency room because of the sudden onset of lower abdominal pain. A transvaginal ultrasound demonstrates no intrauterine gestational sac, but there is a 2 cm left adnexal mass. Which of the following is the most useful procedure to perform at this point for the patient?',
    opts: ['WBC count', 'Urinalysis with microscopic examination', 'Pap smear', 'Serum beta-HCG', 'Endometrial biopsy'],
    ans: 3,
    buzz: 'no intrauterine gestational sac, but there is a 2 cm left adnexal mass',
    pearl: 'Suspected ectopic pregnancy requires immediate serum β-hCG testing alongside transvaginal ultrasound.'
  },
  {
    id: 'Q21',
    ward: 'uterus_cervix_sti',
    q: 'A 35-year-old woman has an 8 cm cystic mass filled with purulent material involving the right adnexal region with many fibrous adhesions in the pelvis. Microscopically, there are thin remnants of fallopian tube and ovary comprising the wall of the mass, with numerous neutrophils filling the lumen. Which of the following infectious agents is most likely to have produced these findings?',
    opts: ['Human papillomavirus', 'Mycobacterium tuberculosis', 'Trichomonas vaginalis', 'Candida albicans', 'Neisseria gonorrhoeae'],
    ans: 4,
    buzz: 'purulent material involving the right adnexal region',
    pearl: 'Tubo-ovarian abscess from pelvic inflammatory disease is most classically caused by Neisseria gonorrhoeae (or Chlamydia).'
  },
  {
    id: 'Q22',
    ward: 'uterus_cervix_sti',
    q: 'A 28-year-old woman presents with sudden onset of severe lower abdominal pain. She has a positive pregnancy test. An ultrasound scan does not reveal a gestational sac in the uterus, but there is a right adnexal mass. The development of these findings is most closely related to past infection with which of the following organisms?',
    opts: ['Treponema pallidum', 'Human papillomavirus', 'Neisseria gonorrhoeae', 'Candida albicans', 'Group B streptococcus'],
    ans: 2,
    buzz: 'positive pregnancy test',
    pearl: 'Prior pelvic inflammatory disease (e.g., Neisseria gonorrhoeae salpingitis) scars fallopian tubes and strongly predisposes to ectopic pregnancy.'
  },
  {
    id: 'Q23',
    ward: 'uterus_cervix_sti',
    q: 'A 23-year-old woman goes to the emergency room because of the sudden onset of lower abdominal pain. Pelvic examination reveals a normal-sized uterus and normal-appearing cervix and vagina. However, there is marked tenderness upon palpation of the left adnexal region. A transvaginal ultrasound demonstrates no intrauterine gestational sac, but there is a 2 cm left adnexal mass. Culdoscopy reveals intra-abdominal hemorrhage. What is the most likely diagnosis?',
    opts: ['Tubal pregnancy', 'Tubo-ovarian abscess', 'Pyosalpinx', 'Serous cystadenoma', 'Dermoid cyst'],
    ans: 0,
    buzz: 'intra-abdominal hemorrhage',
    pearl: 'Sudden pain + empty uterus + adnexal mass + hemoperitoneum = ruptured tubal ectopic pregnancy.'
  },
  {
    id: 'Q24',
    ward: 'uterus_cervix_sti',
    q: 'A 25-year-old woman presents with lower abdominal pain, fever, and vaginal discharge. Pelvic examination reveals bilateral adnexal tenderness and pain when the cervix is manipulated. Cultures taken from the vaginal discharge reveal Neisseria gonorrhoeae. Which of the following is the most likely cause of this patient\'s adnexal pain?',
    opts: ['Ectopic pregnancy', 'Endometriosis', 'Pelvic inflammatory disease', 'Endometrial hyperplasia', 'Tuberculous salpingitis'],
    ans: 2,
    buzz: 'pain when the cervix is manipulated',
    pearl: 'Fever, purulent discharge, cervical motion tenderness, and bilateral adnexal tenderness with N. gonorrhoeae = PID.'
  },
  {
    id: 'Q25',
    ward: 'breast_ca',
    q: 'A 52-year-old woman has noted a lump in her breast for the past 2 months. On physical examination, there is a firm 2–3 cm mass palpable in the upper outer quadrant of her right breast. There are no axillary nodes. A lumpectomy with axillary node dissection is performed. The breast lesion shows positive immunohistochemical staining for HER2/neu (c-erb B2). Staining for estrogen and progesterone receptors is negative. Which additional treatment option is most likely to be efficacious?',
    opts: ['Radical mastectomy', 'Tamoxifen', 'Trastuzumab', 'Vancomycin', 'Excisional biopsy'],
    ans: 2,
    buzz: 'HER2/neu (c-erb B2)',
    pearl: 'HER2/neu-positive breast carcinoma is targeted with trastuzumab (Herceptin), whereas ER/PR-negative tumors do not respond to tamoxifen.'
  },
  {
    id: 'Q26',
    ward: 'breast_ca',
    q: 'A 47-year-old woman undergoes routine mammographic screening and has an abnormal mammogram with multiple small areas of increased density, although a single distinctive lesion is not detectable either by palpation or mammography. A fine needle aspiration biopsy reveals cells suspicious for malignancy. An excisional biopsy reveals lobular carcinoma in situ. Which finding is most likely associated with this carcinoma?',
    opts: ['This neoplasm will remain localized.', 'The opposite breast may also be involved.', 'A family history of breast cancer is unlikely.', 'Paget\'s disease of the nipple probably preceded this lesion.', 'Axillary lymph nodes are infiltrated.'],
    ans: 1,
    buzz: 'lobular carcinoma in situ',
    pearl: 'Lobular carcinoma in situ (LCIS) is frequently multifocal and bilateral (often involving the opposite breast) and acts as a bilateral risk marker.'
  },
  {
    id: 'Q27',
    ward: 'breast_benign',
    q: 'A 15-year-old healthy girl is concerned because her right breast has developed to twice the size of her left breast since the onset of puberty at age 12. On physical examination, both breasts have the same consistency on palpation and there is no tenderness. The nipples and areolae appear normally formed. Which is the most likely cause?',
    opts: ['Cystosarcoma phylloides', 'An ovarian tumor', 'Virginal hypertrophy', 'Fibrocystic changes', 'Infiltrating duct carcinoma'],
    ans: 2,
    buzz: 'twice the size of her left breast since the onset of puberty',
    pearl: 'Marked unilateral or bilateral breast enlargement starting at puberty with normal consistency and no mass is virginal (juvenile) hypertrophy.'
  },
  {
    id: 'Q28',
    ward: 'breast_benign',
    q: 'A 20-year-old woman notes a mass in her left breast after breast self-examination. Her physician palpates a firm, 1–2 cm mass. There is no history of trauma, nipple discharge or pain. No axillary adenopathy is present. Mammography confirms a rounded density without microcalcifications. Which is the most likely diagnosis?',
    opts: ['Focus of fat necrosis', 'Fibroadenoma', 'Intraductal papilloma', 'Infiltrating duct carcinoma', 'Cystosarcoma phylloides'],
    ans: 1,
    buzz: 'rounded density without microcalcifications',
    pearl: 'Young woman (20s) with a well-circumscribed, firm, painless 1–2 cm mobile breast mass = fibroadenoma.'
  },
  {
    id: 'Q29',
    ward: 'breast_benign',
    q: 'A 19-year-old woman gives birth to a healthy male infant at term following an uncomplicated pregnancy. She has not been breastfeeding for a month, but notes that her left breast gradually becomes swollen and painful over the past week. On physical examination, her temperature is 38.2°C. Which is the most likely diagnosis?',
    opts: ['Acute mastitis', 'Fibrocystic disease', 'Fat necrosis', 'Intraductal papilloma', 'Galactocele'],
    ans: 0,
    buzz: 'temperature is 38.2°C',
    pearl: 'Postpartum breast swelling, pain, and fever (38.2°C) point to acute mastitis.'
  },
  {
    id: 'Q30',
    ward: 'breast_benign',
    q: 'A 35-year-old woman has noted a palpable firm, irregular mass in her right breast for the past 3 months. Mammography shows an irregular 2 cm density containing scattered microcalcifications. Biopsy reveals extensive fat necrosis. What is the most likely cause?',
    opts: ['Pregnancy', 'Prolactinoma', 'Trauma', 'Fibrocystic changes', 'Lobular carcinoma in situ'],
    ans: 2,
    buzz: 'extensive fat necrosis',
    pearl: 'Breast fat necrosis is typically caused by prior trauma (or surgery) and can mimic carcinoma clinically and radiologically.'
  },
  {
    id: 'Q31',
    ward: 'breast_benign',
    q: 'A 49-year-old woman notes increasing size of her right breast over the past year. The breast is not painful, but heaviness causes discomfort. The overlying skin and nipple appear normal. Which is the most likely diagnosis?',
    opts: ['Fibroadenoma', 'Phyllodes tumor', 'Sclerosing adenosis', 'Hamartoma', 'Medullary carcinoma'],
    ans: 1,
    buzz: 'increasing size of her right breast over the past year',
    pearl: 'Phyllodes tumor typically occurs in older women (40s–50s) as a large, progressively enlarging, painless breast mass.'
  },
  {
    id: 'Q32',
    ward: 'breast_benign',
    q: 'A 46-year-old woman has a silicone breast implant placed following a left mastectomy for infiltrating ductal carcinoma. She is advised of potential complications, including leakage of the silicone breast implant. Which is most likely to be caused by breast implant leakage?',
    opts: ['Cystosarcoma phylloides', 'Scleroderma', 'Breast abscess', 'Infiltrating duct carcinoma', 'Pain and contracture'],
    ans: 4,
    buzz: 'leakage of the silicone breast implant',
    pearl: 'Silicone implant leakage provokes local fibrous scarring leading to pain and capsular contracture.'
  },
  {
    id: 'Q33',
    ward: 'breast_ca',
    q: 'A 52-year-old woman feels a lump in her right breast. On physical examination, a 4 cm mass is not freely movable and feels quite hard. Fine needle aspiration shows cells morphologically consistent with carcinoma. Which feature is most likely to suggest a worse prognosis?',
    opts: ['Estrogen receptor positivity', 'Family history of breast carcinoma', 'Presence of an in-situ component', 'Lack of aneuploidy', 'Presence of Paget\'s cells in the nipple skin'],
    ans: 3,
    buzz: 'suggest a worse prognosis',
    pearl: 'Exam key = Lack of aneuploidy. Lock that in for test day!'
  },
  {
    id: 'Q34',
    ward: 'breast_benign',
    q: 'A 45-year-old woman feels a lump in her left breast. Her physician palpates a 2 cm irregular area in the upper outer quadrant. Biopsy shows no evidence of carcinoma. Which microscopic finding is most likely to suggest an increased risk for subsequent development of breast carcinoma?',
    opts: ['Lobular epithelial hyperplasia', 'Sclerosing adenosis', 'Fat necrosis', 'Galactocele', 'Multiple cysts'],
    ans: 0,
    buzz: 'increased risk for subsequent development of breast carcinoma',
    pearl: 'Proliferative epithelial hyperplasia (especially atypical ductal or lobular hyperplasia) carries higher future breast cancer risk than non-proliferative cysts/fat necrosis.'
  },
  {
    id: 'Q35',
    ward: 'breast_benign',
    q: 'A 20-year-old woman has recently given birth to a term girl infant. She has been breastfeeding for six weeks. Her left breast becomes painful and slightly swollen. On examination, there is a tender 3 cm mass beneath a nipple showing several painful fissures. Which pathological finding is most likely to be present?',
    opts: ['Infiltrating ductal carcinoma', 'Plasma cell infiltrate', 'Sclerosing adenosis', 'Staphylococcus aureus infection', 'Fat necrosis'],
    ans: 3,
    buzz: 'nipple showing several painful fissures',
    pearl: 'Cracked/fissured nipples during lactation allow Staphylococcus aureus entry, causing acute lactational mastitis.'
  },
  {
    id: 'Q36',
    ward: 'breast_benign',
    q: 'A 25-year-old woman palpates a left breast lump. Fine needle aspiration shows benign cells. Six months later, another biopsy shows ductal epithelial proliferation with ductal apocrine metaplasia, stromal fibrosis and sclerosing adenosis. Which is the most likely diagnosis?',
    opts: ['Duct ectasia', 'Fibroadenoma', 'Intraductal papilloma', 'Fibrocystic changes', 'Phyllodes tumor'],
    ans: 3,
    buzz: 'apocrine metaplasia, stromal fibrosis and sclerosing adenosis',
    pearl: 'Apocrine metaplasia + stromal fibrosis + sclerosing adenosis + epithelial proliferation is the classic histologic triad of fibrocystic changes.'
  },
  {
    id: 'Q37',
    ward: 'breast_benign',
    q: 'A 39-year-old woman has noted a bloody nipple discharge from the right breast for the past 5 weeks. There is no palpable mass or tenderness. A small amount of bloody fluid can be expressed from the right nipple. Which is the most likely diagnosis?',
    opts: ['Mastitis', 'Intraductal papilloma', 'Trauma', 'Infiltrating ductal carcinoma', 'Tuberculosis'],
    ans: 1,
    buzz: 'bloody nipple discharge',
    pearl: 'Painless bloody nipple discharge with no palpable mass in a premenopausal woman is most commonly a benign intraductal papilloma.'
  },
  {
    id: 'Q38',
    ward: 'breast_ca',
    q: 'A 61-year-old woman has noted a rough, reddened appearance increasing in size over the skin of her right breast for 5 months. This persists despite application of a corticosteroid cream. Examination reveals indurated, roughened, reddish-orange skin, nipple retraction and a firm irregular 5 cm mass. Which is the most likely risk factor?',
    opts: ['She is a smoker', 'She has fibrocystic disease', 'Her pregnancy history is G5 P4 Ab1', 'Her mother had the same condition', 'She has human papillomavirus infection'],
    ans: 3,
    buzz: 'indurated, roughened, reddish-orange skin',
    pearl: 'First-degree family history (mother with breast cancer) is a major risk factor for breast carcinoma.'
  },
  {
    id: 'Q39',
    ward: 'breast_benign',
    q: 'A clinical study involves women aged 15–45 years who palpated breast lumps on self-examination. All underwent needle biopsy or excision. Which diagnosis is likely to be the most frequently made?',
    opts: ['Abscess', 'Fibroadenoma', 'Fibrocystic changes', 'Lobular carcinoma in situ', 'Infiltrating ductal carcinoma'],
    ans: 2,
    buzz: 'women aged 15–45 years who palpated breast lumps',
    pearl: 'Fibrocystic change is the most common benign breast lesion overall in reproductive-age women.'
  },
  {
    id: 'Q40',
    ward: 'breast_benign',
    q: 'A pathological study compares phyllodes tumors and fibroadenomas. Which feature is most likely to have a greater frequency in patients with phyllodes tumors?',
    opts: ['Stromal cellularity', 'Size of the tumor', 'Patient age', 'Location within the breast', 'Mammographic appearance'],
    ans: 0,
    buzz: 'compares phyllodes tumors and fibroadenomas',
    pearl: 'Phyllodes tumors are distinguished histologically from fibroadenomas by markedly increased stromal cellularity (leaf-like projections).'
  },
  {
    id: 'Q41',
    ward: 'breast_ca',
    q: 'A 30-year-old woman has felt a mass in her right breast for 6 months. Examination reveals a 5 cm breast mass and firm, non-tender lymphadenopathy. Cytology shows carcinoma cells. A right mastectomy with axillary lymph node dissection reveals a poorly differentiated carcinoma that is negative for estrogen and progesterone receptors but positive for HER2/neu. Her sister is also found to have a similar breast lesion. Which is the most likely risk factor?',
    opts: ['BRCA-1 mutation', 'Late menarche', 'Positive antinuclear antibody test', 'Exposure to hydrocarbon compounds', 'Prior fibrocystic changes'],
    ans: 0,
    buzz: 'Her sister is also found to have a similar breast lesion',
    pearl: 'Early-onset (30 y/o), poorly differentiated breast cancer with an affected sister strongly indicates an inherited BRCA1 mutation.'
  },
  {
    id: 'Q42',
    ward: 'breast_ca',
    q: 'A 45-year-old woman has noted a mass in her right breast for 7 months. Biopsy reveals carcinoma. Which pathological finding suggests a better prognosis?',
    opts: ['Lack of estrogen receptor positivity', 'A solitary axillary lymph node metastasis', 'Tumor size', 'Aneuploidy by flow cytometry', 'An intraductal histologic pattern'],
    ans: 4,
    buzz: 'suggests a better prognosis',
    pearl: 'An intraductal (in-situ / non-invasive) histologic pattern carries a far better prognosis than invasive disease, ER-negativity, nodal metastasis, or aneuploidy.'
  },
  {
    id: 'Q43',
    ward: 'breast_benign',
    q: 'A 51-year-old healthy man has noted bilaterally enlarged breasts for 35 years. Examination reveals breasts enlarged to three times normal size, without masses, tenderness or axillary lymphadenopathy. Which condition is most likely to be associated with his breast enlargement?',
    opts: ['History of antidepressant drug therapy', '47, XXY karyotype', 'Family history', 'Seminoma of the testis', 'Increased oestrogenic activity'],
    ans: 1,
    buzz: 'bilaterally enlarged breasts for 35 years',
    pearl: 'Longstanding painless bilateral gynecomastia since youth in an adult male points to Klinefelter syndrome (47, XXY).'
  },
  {
    id: 'Q44',
    ward: 'breast_benign',
    q: 'Which of the following patients is most likely to have a breast lesion consisting of a solitary, well-circumscribed, 1 cm firm nodule palpated in the lower outer quadrant?',
    opts: ['62-year-old woman with enlarged, firm axillary lymph nodes', '20-year-old man with bilateral breast enlargement', '22-year-old woman who is asymptomatic', '45-year-old woman with bloody nipple discharge', '5-year-old girl with precocious puberty'],
    ans: 2,
    buzz: 'solitary, well-circumscribed, 1 cm firm nodule',
    pearl: 'A solitary, well-circumscribed 1 cm firm breast nodule describes a fibroadenoma, characteristically seen in an asymptomatic woman in her 20s.'
  },
  {
    id: 'Q45',
    ward: 'breast_ca',
    q: 'A screening mammogram in a 49-year-old woman shows a 3 cm area of microcalcifications in her left breast. Biopsy shows ducts containing solid sheets of malignant cells with central necrosis and calcification. There is no invasion. A lumpectomy is performed, and axillary lymph nodes are negative. Which is the most likely outcome?',
    opts: ['Recurrence in the opposite breast', 'Cure with no further therapy', 'Response to therapy with tamoxifen', 'Development of inflammatory carcinoma', 'Her children will inherit a BRCA-1 mutation'],
    ans: 1,
    buzz: 'There is no invasion',
    pearl: 'Comedo-type DCIS (central necrosis + microcalcifications, no basement membrane invasion) has an excellent prognosis with excision.'
  },
  {
    id: 'Q46',
    ward: 'breast_ca',
    q: 'A 69-year-old woman has a screening mammogram showing an irregular 1–2 cm density in her right breast. Needle biopsy reveals malignant cells floating in mucinous lakes. The nuclei show minimal pleomorphism and no mitoses. The cells are positive for estrogen receptors and negative for HER2. A bone scan is negative. What is the most likely grade and stage designation?',
    opts: ['Grade I, Stage T1 M0 N0', 'Grade I, Stage T2 M1 N1', 'Grade II, Stage T3 M0 N0', 'Grade II, Stage T2 M0 N1', 'Grade III, Stage T3 M0 N1'],
    ans: 0,
    buzz: 'minimal pleomorphism and no mitoses',
    pearl: '1–2 cm = T1, no nodes/mets = N0 M0, and minimal pleomorphism / no mitoses (mucinous carcinoma) = Grade I.'
  },
  {
    id: 'Q47',
    ward: 'breast_ca',
    q: 'A 47-year-old woman has an invasive lobular carcinoma of the right breast. Which of the following is the most likely finding associated with this carcinoma?',
    opts: ['This neoplasm will remain localized.', 'The opposite breast may also be involved.', 'A family history of breast cancer is unlikely.', 'Paget\'s disease of the nipple probably preceded this lesion.', 'Estrogen receptor assay will probably be negative.'],
    ans: 1,
    buzz: 'invasive lobular carcinoma',
    pearl: 'Invasive lobular carcinoma has a notably higher frequency of bilaterality (involvement of the opposite breast) and multifocality.'
  },
  {
    id: 'Q48',
    ward: 'breast_benign',
    q: 'A 20-year-old woman notes a firm, 1–2 cm mass in her left breast. There is no nipple discharge or pain, and no axillary adenopathy. Mammography confirms a rounded density without microcalcifications. Which is the most likely diagnosis?',
    opts: ['Focus of fat necrosis', 'Fibroadenoma', 'Intraductal papilloma', 'Infiltrating ductal carcinoma', 'Cystosarcoma phylloides'],
    ans: 1,
    buzz: 'firm, 1–2 cm mass in her left breast',
    pearl: 'Classic young female presentation of a fibroadenoma: firm, painless, mobile, well-defined 1–2 cm mass.'
  },
  {
    id: 'Q49',
    ward: 'breast_benign',
    q: 'A 35-year-old woman has a palpable firm, irregular mass in her right breast. Mammography shows an irregular density containing scattered microcalcifications. Biopsy reveals extensive fat necrosis. Which is the most likely etiology?',
    opts: ['Pregnancy', 'Prolactinoma', 'Trauma', 'Fibrocystic changes', 'Lobular carcinoma in situ'],
    ans: 2,
    buzz: 'Biopsy reveals extensive fat necrosis',
    pearl: 'Trauma to breast adipose tissue leads to fat necrosis with lipid-laden macrophages, giant cells, and calcifications.'
  },
  {
    id: 'Q50',
    ward: 'breast_benign',
    q: 'A 49-year-old woman notes increasing size of her right breast. Mammography reveals a solid fleshy 12 cm circumscribed mass with cystic areas. Microscopic examination reveals stromal and epithelial components. Which is the most likely diagnosis?',
    opts: ['Fibroadenoma', 'Phyllodes tumor', 'Sclerosing adenosis', 'Hamartoma', 'Medullary carcinoma'],
    ans: 1,
    buzz: 'solid fleshy 12 cm circumscribed mass with cystic areas',
    pearl: 'Huge (12 cm) fleshy, leaf-like fibroepithelial tumor in a middle-aged woman is a phyllodes tumor.'
  },
  {
    id: 'Q51',
    ward: 'breast_ca',
    q: 'A 52-year-old woman has a 4 cm hard mass, not freely movable in her right breast. Cytologic examination shows malignant epithelial cells. Which feature suggests a worse prognosis?',
    opts: ['Estrogen receptor positivity', 'Family history of breast carcinoma', 'Presence of an in-situ component', 'Axillary lymph node metastases', 'Lack of aneuploidy'],
    ans: 3,
    buzz: 'suggests a worse prognosis',
    pearl: 'Axillary lymph node metastasis is the single most important adverse prognostic factor in invasive breast carcinoma.'
  },
  {
    id: 'Q52',
    ward: 'breast_benign',
    q: 'A 45-year-old woman has a 2 cm lump in her left breast. Microscopic examination shows no evidence of carcinoma. Which microscopic finding is most likely to suggest an increased risk for subsequent development of breast carcinoma?',
    opts: ['Atypical ductal hyperplasia', 'Sclerosing adenosis', 'Fat necrosis', 'Apocrine metaplasia', 'Multiple cysts'],
    ans: 0,
    buzz: 'increased risk for subsequent development of breast carcinoma',
    pearl: 'Atypical ductal hyperplasia (ADH) confers a significantly elevated (4–5×) risk of future invasive breast carcinoma.'
  },
  {
    id: 'Q53',
    ward: 'breast_benign',
    q: 'A 20-year-old woman has recently given birth and has been breastfeeding her baby for six weeks. Her left breast becomes painful and slightly swollen. Examination reveals a tender 3 cm mass beneath a nipple showing several painful fissures. Which pathological finding is most likely to be present?',
    opts: ['Infiltrating ductal carcinoma', 'Plasma cell infiltrate', 'Sclerosing adenosis', 'Staphylococcus aureus infection', 'Fat necrosis'],
    ans: 3,
    buzz: 'several painful fissures',
    pearl: 'Lactational acute mastitis enters through nipple fissures and is most commonly caused by Staphylococcus aureus.'
  },
  {
    id: 'Q54',
    ward: 'breast_benign',
    q: 'A 25-year-old woman palpates a left breast lump. Microscopic examination shows ductal epithelial proliferation with ductal apocrine metaplasia, stromal fibrosis and sclerosing adenosis. Which is the most likely diagnosis?',
    opts: ['Fat necrosis', 'Ductal carcinoma in situ', 'Lobular carcinoma in situ', 'Fibrocystic changes', 'Intraductal papilloma'],
    ans: 3,
    buzz: 'ductal apocrine metaplasia, stromal fibrosis and sclerosing adenosis',
    pearl: 'Fibrocystic changes combine cysts/apocrine metaplasia, stromal fibrosis, and sclerosing adenosis.'
  },
  {
    id: 'Q55',
    ward: 'breast_ca',
    q: 'A 39-year-old woman has noted a red, scaling area on the skin of her right breast areola for 3 months. Microscopic examination shows large cells at the dermal-epidermal junction that stain positively for mucin. Which is the most likely diagnosis?',
    opts: ['Nipple discharge', 'Paget\'s disease of breast', 'Intraductal carcinoma', 'Eczematous dermatitis', 'Inflammatory carcinoma'],
    ans: 1,
    buzz: 'large cells at the dermal-epidermal junction that stain positively for mucin',
    pearl: 'Eczematoid scaling of the nipple/areola with large intraepidermal mucin-positive Paget cells = Paget disease of the breast (underlying DCIS/IDC).'
  },
  {
    id: 'Q56',
    ward: 'breast_ca',
    q: 'A 61-year-old woman has noted indurated, roughened and reddish-orange skin of her right breast for 5 months. There is nipple retraction and a firm, irregular 5 cm mass. Which is the most likely risk factor?',
    opts: ['She is a smoker', 'She has fibrocystic disease', 'She has 5 children', 'Her mother had the same condition', 'She has human papillomavirus infection'],
    ans: 3,
    buzz: 'indurated, roughened and reddish-orange skin',
    pearl: 'Peau d’orange + nipple retraction = breast cancer; family history in a mother is the classic risk factor.'
  },
  {
    id: 'Q57',
    ward: 'breast_ca',
    q: 'A 42-year-old woman has a 9 cm, soft and fleshy, movable mass in her left breast. The overlying skin appears normal, and there is no axillary lymphadenopathy. Microscopic examination shows little fibrosis surrounding sheets of cells with frequent mitoses. Which is the most likely diagnosis?',
    opts: ['Infiltrating ductal carcinoma', 'Paget\'s disease of breast', 'Medullary carcinoma', 'Lobular carcinoma', 'Cystosarcoma phylloides'],
    ans: 2,
    buzz: 'sheets of cells with frequent mitoses',
    pearl: 'Medullary carcinoma forms a soft, fleshy, well-circumscribed mass with syncytial sheets of pleomorphic cells, frequent mitoses, and minimal desmoplasia.'
  },
  {
    id: 'Q58',
    ward: 'breast_ca',
    q: 'A 45-year-old woman has a 5 cm mass in her right breast. Microscopic examination reveals carcinoma. Which pathological finding suggests a better prognosis?',
    opts: ['No axillary lymph node metastasis', 'Lack of estrogen receptor positivity', 'Large tumor size', 'Aneuploidy by flow cytometry', 'An intraductal histologic pattern'],
    ans: 0,
    buzz: 'suggests a better prognosis',
    pearl: 'Absence of axillary lymph node metastasis is the strongest favorable prognostic indicator in breast carcinoma.'
  },
  {
    id: 'Q59',
    ward: 'breast_benign',
    q: 'A 46-year-old woman presents for a follow-up appointment. She has noted green-white, inspissated discharge from her nipple. On physical examination, the right nipple is retracted. Mammography does not show any clear masses. What is the likely diagnosis?',
    opts: ['Phyllodes tumor', 'Intraductal papilloma', 'Mammary duct ectasia', 'Invasive ductal carcinoma', 'Acute mastitis', 'Fibrocystic change'],
    ans: 2,
    buzz: 'green-white, inspissated discharge',
    pearl: 'Mammary duct ectasia affects multiparous perimenopausal women with thick green-white/cheesy nipple discharge and nipple retraction without a true mass.'
  },
  {
    id: 'Q60',
    ward: 'uterus_cervix_sti',
    q: 'A 65-year-old woman had stage IV cervical cancer. If untreated, which of the following could be the cause of death in this patient?',
    opts: ['Renal failure', 'Lung metastases', 'Brain metastases', 'Vertebral fractures', 'Adrenal cortical failure'],
    ans: 0,
    buzz: 'stage IV cervical cancer',
    pearl: 'Advanced cervical cancer spreads locally into parametria and obstructs both ureters, leading to hydronephrosis, renal failure, and uremia.'
  },
  {
    id: 'Q61',
    ward: 'male_uro',
    q: 'A 78-year-old man was admitted to the hospital due to acute urinary tract obstruction. For the past few years, he has had recurrent bouts of cystitis. Two days before being admitted to the hospital, he was not able to urinate at all. What is the probable cause of bladder outlet obstruction in this case?',
    opts: ['Urethral stricture', 'Nodular prostatic hyperplasia', 'Urothelial cell carcinoma of the bladder', 'Nephrogenic metaplasia', 'Prostatic adenocarcinoma'],
    ans: 1,
    buzz: 'recurrent bouts of cystitis',
    pearl: 'Nodular prostatic hyperplasia (BPH) compresses the prostatic urethra in older men, causing stasis, recurrent cystitis, and acute urinary retention.'
  },
  {
    id: 'Q62',
    ward: 'uterus_cervix_sti',
    q: 'A 32-year-old male presents with a very painful genital ulcer and adenopathy. A swab was taken to the laboratory for tissue culture and revealed multinucleated giant cells and intranuclear inclusion bodies. What is the causative pathogen?',
    opts: ['HSV', 'HPV', 'Neisseria gonorrhoeae', 'Treponema pallidum', 'Chlamydia trachomatis'],
    ans: 0,
    buzz: 'multinucleated giant cells and intranuclear inclusion bodies',
    pearl: 'Painful genital ulcers + multinucleated giant cells + Cowdry A intranuclear inclusions = Herpes Simplex Virus (HSV).'
  },
  {
    id: 'Q63',
    ward: 'male_uro',
    q: 'An 8-year-old boy is brought to the physician by his parents, who noticed the appearance of puberty symptoms in him. Physical examination revealed enlargement of the external genitalia and facial hair. Which of the following neoplasms is the most likely cause of precocious puberty in this patient?',
    opts: ['Seminoma', 'Yolk sac tumor', 'Leydig cell tumor', 'Pheochromocytoma', 'Craniopharyngioma'],
    ans: 2,
    buzz: 'appearance of puberty symptoms',
    pearl: 'Testicular Leydig cell tumors secrete androgens (testosterone), causing precocious puberty in young boys.'
  },
  {
    id: 'Q64',
    ward: 'uterus_cervix_sti',
    q: 'A 4-year-old female child presents with polypoid, grape-like masses projecting from the vagina. Histological examination of the biopsy shows small round malignant tumor cells, some of which have eosinophilic strap-like cytoplasm. This lesion is best classified as:',
    opts: ['Condyloma acuminatum', 'Infiltrating squamous cell carcinoma', 'Neuroblastoma', 'Sarcoma botryoides', 'Vulvar intraepithelial neoplasia'],
    ans: 3,
    buzz: 'grape-like masses projecting from the vagina',
    pearl: 'Sarcoma botryoides (embryonal rhabdomyosarcoma) presents in young girls as grape-like vaginal polyps with strap-like rhabdomyoblasts.'
  },
  {
    id: 'Q65',
    ward: 'uterus_cervix_sti',
    q: 'A 36-year-old woman presents with advanced cervical carcinoma, and CT scan shows pelvic spread. If this condition is not surgically corrected, the patient\'s kidney will most likely develop which of the following conditions?',
    opts: ['Hydronephrosis', 'Tubulointerstitial nephritis', 'Acute vasculitis', 'Staghorn calculi', 'Polycystic kidney disease'],
    ans: 0,
    buzz: 'advanced cervical carcinoma, and CT scan shows pelvic spread',
    pearl: 'Pelvic extension of cervical cancer compresses the ureters externally, producing hydroureter and hydronephrosis.'
  },
  {
    id: 'Q66',
    ward: 'male_uro',
    q: 'A 65-year-old man presents with scrotal enlargement. Which of the following is a possible cause, particularly in old age?',
    opts: ['Lymphoma', 'Spermocytic seminoma', 'Embryonal carcinoma', 'Yolk sac tumor', 'Choriocarcinoma'],
    ans: 0,
    buzz: 'particularly in old age',
    pearl: 'Testicular lymphoma is the most common testicular neoplasm in men over 60 years old (often bilateral).'
  },
  {
    id: 'Q67',
    ward: 'breast_ca',
    q: 'A woman presents with a movable breast mass. Histopathological examination shows lymphoplasmacytic infiltration, normal overlying skin, and tumor cells arranged in continuous sheets (syncytial pattern). What is the most likely diagnosis?',
    opts: ['Invasive lobular carcinoma', 'Medullary carcinoma', 'Tubular carcinoma', 'Mucinous carcinoma', 'Invasive papillary carcinoma'],
    ans: 1,
    buzz: 'continuous sheets (syncytial pattern)',
    pearl: 'Medullary breast carcinoma shows syncytial sheets of large tumor cells accompanied by a prominent lymphoplasmacytic infiltrate.'
  },
  {
    id: 'Q68',
    ward: 'male_uro',
    q: 'A patient presents with a testicular tumor showing features of an endodermal sinus (yolk sac) tumor. Which tumor marker is expected to be elevated?',
    opts: ['CEA', 'CA-125', 'AFP', 'PSA', 'β-hCG'],
    ans: 2,
    buzz: 'endodermal sinus (yolk sac) tumor',
    pearl: 'Yolk sac (endodermal sinus) tumor produces alpha-fetoprotein (AFP).'
  },
  {
    id: 'Q69',
    ward: 'uterus_cervix_sti',
    q: 'A woman presents with abnormal uterine bleeding due to excessive estrogen stimulation. Endometrial biopsy shows endometrial hyperplasia. What is the most likely underlying cause?',
    opts: ['Progesterone excess', 'Estrogen excess', 'Androgen excess', 'Prolactin deficiency', 'Reduced gonadotropin secretion'],
    ans: 1,
    buzz: 'excessive estrogen stimulation',
    pearl: 'Unopposed estrogen excess drives endometrial gland proliferation, leading to endometrial hyperplasia.'
  },
  {
    id: 'Q70',
    ward: 'uterus_cervix_sti',
    q: 'A patient is diagnosed with adenomyosis. This condition is classified as which of the following?',
    opts: ['Endometriosis', 'Endometrial hyperplasia', 'Endometrial carcinoma', 'Leiomyoma', 'Endometrial polyp'],
    ans: 0,
    buzz: 'adenomyosis',
    pearl: 'Adenomyosis (endometrial glands and stroma within the myometrium) is classified as internal endometriosis.'
  },
  {
    id: 'Q71',
    ward: 'ovary_gtd',
    q: 'A patient presents with an ovarian cyst containing fluid and partially ciliated epithelial lining. What is the most likely diagnosis?',
    opts: ['Mucinous cystadenoma', 'Serous cystadenoma', 'Mature cystic teratoma', 'Endometriotic cyst', 'Granulosa cell tumor'],
    ans: 1,
    buzz: 'partially ciliated epithelial lining',
    pearl: 'Serous cystadenoma has watery fluid and a single layer of ciliated/non-ciliated cuboidal-to-columnar (tubal-type) epithelium.'
  },
  {
    id: 'Q72',
    ward: 'ovary_gtd',
    q: 'A young girl presents with precocious puberty. Investigations reveal an ovarian granulosa cell tumor. Which hormone is responsible for this manifestation?',
    opts: ['Testosterone', 'Progesterone', 'Estrogen', 'hCG', 'Androstenedione'],
    ans: 2,
    buzz: 'ovarian granulosa cell tumor',
    pearl: 'Granulosa cell tumors secrete estrogen, producing precocious puberty in children and endometrial hyperplasia in adults.'
  },
  {
    id: 'Q73',
    ward: 'uterus_cervix_sti',
    q: 'A woman presents with abnormal uterine bleeding. Endometrial biopsy shows crowded back-to-back glands lined by mitotically active epithelium with cellular atypia. What is the most likely diagnosis?',
    opts: ['Endometrial atrophy', 'Simple endometrial hyperplasia without atypia', 'Atypical endometrial hyperplasia', 'Endometrial polyp', 'Chronic endometritis'],
    ans: 2,
    buzz: 'crowded back-to-back glands',
    pearl: 'Crowded back-to-back glands with nuclear/cellular atypia define atypical endometrial hyperplasia (high risk of progression to carcinoma).'
  },
  {
    id: 'Q74',
    ward: 'uterus_cervix_sti',
    q: 'Why is colposcopy performed in a patient diagnosed with cervical intraepithelial neoplasia (CIN)?',
    opts: ['To assess the cervical lesion and identify areas suspicious for invasive carcinoma', 'To detect ovarian metastasis', 'To assess endometrial thickness', 'To diagnose pelvic inflammatory disease', 'To evaluate the patency of the uterine tubes'],
    ans: 0,
    buzz: 'cervical intraepithelial neoplasia (CIN)',
    pearl: 'Colposcopy magnifies the cervix (often with acetic acid) to map abnormal CIN areas and guide targeted biopsy for ruling out invasion.'
  },
  {
    id: 'Q75',
    ward: 'male_uro',
    q: 'Which of the following may develop as a complication of benign prostatic hyperplasia (BPH)?',
    opts: ['Hydroureter', 'Renal cell carcinoma', 'Renal artery stenosis', 'Glomerulonephritis', 'Polycystic kidney disease'],
    ans: 0,
    buzz: 'benign prostatic hyperplasia (BPH)',
    pearl: 'Chronic bladder outlet obstruction in BPH causes bladder hypertrophy, back-pressure into ureters, hydroureter, and hydronephrosis.'
  },
  {
    id: 'Q76',
    ward: 'uterus_cervix_sti',
    q: 'A woman presents with mucin-filled cysts in the cervical mucosa due to obstruction of endocervical glands by squamous metaplasia. What is the most likely diagnosis?',
    opts: ['Endocervical polyp', 'Nabothian cyst', 'Cervical leiomyoma', 'Cervical squamous cell carcinoma', 'Cervical endometriosis'],
    ans: 1,
    buzz: 'obstruction of endocervical glands by squamous metaplasia',
    pearl: 'Nabothian cysts form when squamous metaplasia covers and obstructs the orifices of mucin-secreting endocervical glands.'
  },
  {
    id: 'Q77',
    ward: 'breast_ca',
    q: 'Triple-negative breast carcinoma may be associated with which of the following tumor types?',
    opts: ['Luminal A carcinoma', 'Luminal B carcinoma', 'HER2-enriched carcinoma', 'Basal-like carcinoma', 'Both basal-like and medullary carcinoma'],
    ans: 4,
    buzz: 'Triple-negative breast carcinoma',
    pearl: 'Triple-negative (ER-, PR-, HER2-) breast cancers include basal-like and medullary carcinomas.'
  },
  {
    id: 'Q78',
    ward: 'uterus_cervix_sti',
    q: 'A woman presents with advanced cervical cancer. What is the most common cause of death?',
    opts: ['Lung metastases', 'Brain metastases', 'Renal failure and uremia', 'Liver failure', 'Intestinal obstruction'],
    ans: 2,
    buzz: 'advanced cervical cancer',
    pearl: 'Bilateral ureteral obstruction from local pelvic spread causes renal failure and uremia—the most common cause of death in cervical cancer.'
  }
];
