// Parser for incoming sales template in Telegram
// Matches provinces, packages (Cream & ឫសដូង Combo), delivery, seller, customer phone, price, and date.

const CAMBODIA_PROVINCES = [
  { id: 'phnom_penh', km: 'ភ្នំពេញ', en: 'Phnom Penh', aliases: ['ភ្នំពេញ', 'phnom penh', 'pp'] },
  { id: 'kandal', km: 'កណ្តាល', en: 'Kandal', aliases: ['កណ្តាល', 'កណ្ដាល', 'kandal'] },
  { id: 'kampong_cham', km: 'កំពង់ចាម', en: 'Kampong Cham', aliases: ['កំពង់ចាម', 'kampong cham'] },
  { id: 'kampong_chhnang', km: 'កំពង់ឆ្នាំង', en: 'Kampong Chhnang', aliases: ['កំពង់ឆ្នាំង', 'kampong chhnang'] },
  { id: 'kampong_speu', km: 'កំពង់ស្ពឺ', en: 'Kampong Speu', aliases: ['កំពង់ស្ពឺ', 'kampong speu'] },
  { id: 'kampong_thom', km: 'កំពង់ធំ', en: 'Kampong Thom', aliases: ['កំពង់ធំ', 'kampong thom'] },
  { id: 'kampot', km: 'កំពត', en: 'Kampot', aliases: ['កំពត', 'kampot'] },
  { id: 'koh_kong', km: 'កោះកុង', en: 'Koh Kong', aliases: ['កោះកុង', 'koh kong'] },
  { id: 'kep', km: 'កែប', en: 'Kep', aliases: ['កែប', 'kep'] },
  { id: 'kratie', km: 'ក្រចេះ', en: 'Kratie', aliases: ['ក្រចេះ', 'kratie'] },
  { id: 'takeo', km: 'តាកែវ', en: 'Takeo', aliases: ['តាកែវ', 'takeo'] },
  { id: 'tboung_khmum', km: 'ត្បូងឃ្មុំ', en: 'Tboung Khmum', aliases: ['ត្បូងឃ្មុំ', 'tboung khmum'] },
  { id: 'battambang', km: 'បាត់ដំបង', en: 'Battambang', aliases: ['បាត់ដំបង', 'battambang'] },
  { id: 'banteay_meanchey', km: 'បន្ទាយមានជ័យ', en: 'Banteay Meanchey', aliases: ['បន្ទាយមានជ័យ', 'banteay meanchey'] },
  { id: 'pailin', km: 'ប៉ៃលិន', en: 'Pailin', aliases: ['ប៉ៃលិន', 'pailin'] },
  { id: 'pursat', km: 'ពោធិ៍សាត់', en: 'Pursat', aliases: ['ពោធិ៍សាត់', 'pursat'] },
  { id: 'preah_vihear', km: 'ព្រះវិហារ', en: 'Preah Vihear', aliases: ['ព្រះវិហារ', 'preah vihear'] },
  { id: 'preah_sihanouk', km: 'ព្រះសីហនុ', en: 'Preah Sihanouk', aliases: ['ព្រះសីហនុ', 'កំពង់សោម', 'sihanoukville', 'preah sihanouk'] },
  { id: 'prey_veng', km: 'ព្រៃវែង', en: 'Prey Veng', aliases: ['ព្រៃវែង', 'prey veng'] },
  { id: 'mondulkiri', km: 'មណ្ឌលគិរី', en: 'Mondulkiri', aliases: ['មណ្ឌលគិរី', 'mondulkiri'] },
  { id: 'ratanakiri', km: 'រតនគិរី', en: 'Ratanakiri', aliases: ['រតនគិរី', 'ratanakiri'] },
  { id: 'siem_reap', km: 'សៀមរាប', en: 'Siem Reap', aliases: ['សៀមរាប', 'siem reap'] },
  { id: 'stung_treng', km: 'ស្ទឹងត្រែង', en: 'Stung Treng', aliases: ['ស្ទឹងត្រែង', 'stung treng'] },
  { id: 'svay_rieng', km: 'ស្វាយរៀង', en: 'Svay Rieng', aliases: ['ស្វាយរៀង', 'svay rieng'] },
  { id: 'oddar_meanchey', km: 'ឧត្តរមានជ័យ', en: 'Oddar Meanchey', aliases: ['ឧត្តរមានជ័យ', 'oddar meanchey'] },
];

const PACKAGES = [
  { id: 'set_1', tubes: 1, cans: 0, nameKm: 'ឈុត ១ ទីប', price: 17 },
  { id: 'set_3', tubes: 3, cans: 0, nameKm: 'ឈុត ២ + ១ ទីប', price: 30 },
  { id: 'set_6', tubes: 6, cans: 0, nameKm: 'ឈុត ៣ + ៣ ទីប', price: 50 },
  { id: 'set_10', tubes: 10, cans: 0, nameKm: 'ឈុត ៥ + ៥ ទីប', price: 70 },
  { id: 'combo_1_1', tubes: 1, cans: 1, nameKm: 'ឈុត ១ កំប៉ុង + ១ ទីប', price: 50 },
  { id: 'combo_2_2', tubes: 2, cans: 2, nameKm: 'ឈុត ២ កំប៉ុង + ២ ទីប', price: 90 },
  { id: 'combo_3_3', tubes: 3, cans: 3, nameKm: 'ឈុត ៣ កំប៉ុង + ៣ ទីប', price: 135 },
  { id: 'combo_5_5', tubes: 5, cans: 5, nameKm: 'ឈុត ៥ កំប៉ុង + ៥ ទីប', price: 180 },
  { id: 'set_other', tubes: 0, cans: 0, nameKm: 'ឈុត ផ្សេងៗ', price: 0 },
];

const SELLER_COMMISSION_RATES = {
  standard: {
    set_1: 1.0,
    set_3: 2.0,
    set_6: 3.0,
    set_10: 5.0,
    combo_1_1: 3.0,
    combo_2_2: 10.0,
    combo_3_3: 15.0,
    combo_5_5: 25.0,
    set_other: 0,
  },
  cod: {
    set_1: 0.7,
    set_3: 1.5,
    set_6: 2.5,
    set_10: 4.5,
    combo_1_1: 2.5,
    combo_2_2: 9.5,
    combo_3_3: 14.5,
    combo_5_5: 24.5,
    set_other: 0,
  },
};

// Normalize Seller Names (Standardizing Team Leaders)
function normalizeSellerName(name) {
  if (!name) return 'ទូទៅ';
  // Normalize Khmer Coeng Da (្ដ \u17D2\u178A) -> Coeng Ta (្ត \u17D2\u178F) which look visually identical
  const clean = name
    .replace(/[\p{Extended_Pictographic}\uFE0E\uFE0F\s\u200B\u200C\u200D]+/gu, '')
    .replace(/\u17D2\u178A/g, '\u17D2\u178F')
    .trim();
  if (clean.includes('ស៊ីង') || clean.includes('សុីង') || clean.includes('ស៊ឹង') || clean.includes('សុឺង')) {
    return 'ស៊ីង អ៊ី';
  }
  if (clean.includes('ណាក់') || clean.includes('ចំរើន')) {
    return 'ណាក់ ចំរើន';
  }
  if (clean.includes('ចិន្តា') || (clean.includes('ឆេង') && clean.includes('ចិន'))) {
    return 'ឆេង ចិន្តា';
  }
  return name.trim();
}

// Detect which Team Leader an order belongs to
function detectTeamLeader(rawText = '', sellerName = '') {
  if (rawText) {
    const lines = rawText.split('\n');
    // 1. Direct match for ថ្នាក់ដឹកនាំ: or មេក្រុម:
    for (const line of lines) {
      const match = line.match(/(?:ថ្នាក់ដឹកនាំ|មេក្រុម|team\s*leader)\s*[:=]\s*(.+)/i);
      if (match && match[1]) {
        const extracted = match[1]
          .replace(/[\p{Extended_Pictographic}\uFE0E\uFE0F\u200B\u200C\u200D]+/gu, '')
          .trim();
        if (extracted) {
          if (/ឡា\s*ធីតា/i.test(extracted)) return 'ឡា ធីតា';
          if (/ឡា\s*បុប្ផា/i.test(extracted)) return 'ឡា បុប្ផា';
          if (/ផល\s*សុម៉ាលីតា/i.test(extracted)) return 'ផល សុម៉ាលីតា';
          if (/ឆេង\s*សម្ភស្ស/i.test(extracted)) return 'ឆេង សម្ភស្ស';
          if (/ឆេង\s*រ៉ាឈីត/i.test(extracted)) return 'ឆេង រ៉ាឈីត';
          if (/ឆេង\s*ចិន(?:្ត|្ដ)ា/i.test(extracted)) return 'ឆេង ចិន្តា';
          if (/វណ្ណ\s*ធីតា/i.test(extracted)) return 'វណ្ណ ធីតា';
          if (/ស៊ីង|សុីង|ស៊ឹង|សុឺង/i.test(extracted)) return 'ស៊ីង អ៊ី';
          return extracted;
        }
      }
    }

    // 2. Named leader checks
    for (const line of lines) {
      if (/ថ្នាក់ដឹកនាំ|មេក្រុម|team/i.test(line)) {
        if (/ឡា\s*ធីតា/i.test(line)) return 'ឡា ធីតា';
        if (/ឡា\s*បុប្ផា/i.test(line)) return 'ឡា បុប្ផា';
        if (/ផល\s*សុម៉ាលីតា/i.test(line)) return 'ផល សុម៉ាលីតា';
        if (/ឆេង\s*សម្ភស្ស/i.test(line)) return 'ឆេង សម្ភស្ស';
        if (/ឆេង\s*រ៉ាឈីត/i.test(line)) return 'ឆេង រ៉ាឈីត';
        if (/ឆេង\s*ចិន(?:្ត|្ដ)ា/i.test(line)) return 'ឆេង ចិន្តា';
        if (/វណ្ណ\s*ធីតា/i.test(line)) return 'វណ្ណ ធីតា';
        if (/ស៊ីង|សុីង|ស៊ឹង|សុឺង/i.test(line)) return 'សុីង អុឺ';
      }
    }
  }

  return 'ទូទៅ';
}

function getKhmerToday() {
  const formatter = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Phnom_Penh',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  });
  return formatter.format(new Date()); // YYYY-MM-DD
}

// Convert Khmer digits to Arabic digits: ០-៩ -> 0-9
function normalizeKhmerDigits(str) {
  if (!str) return '';
  const khmerNums = ['០', '១', '២', '៣', '៤', '៥', '៦', '៧', '៨', '៩'];
  let res = str;
  khmerNums.forEach((k, idx) => {
    res = res.split(k).join(idx.toString());
  });
  return res;
}

// Clean text by stripping emojis and leading decorative marks safely without breaking Unicode surrogates
function cleanLineText(str) {
  if (!str) return '';
  let res = str.replace(/[\p{Extended_Pictographic}\uFE0E\uFE0F]/gu, '');
  res = res.replace(/^[\s*#\-:៖•~`!@%^&*()+=[\]{}'\"<>?\/]+/g, '');
  res = res.replace(/[\s*#\-:៖•~`!@%^&*()+=[\]{}'\"<>?\/]+$/g, '');
  return (res.toWellFormed ? res.toWellFormed() : res).trim();
}

// Parse Date string into YYYY-MM-DD
function parseKhmerDate(rawStr) {
  if (!rawStr) return getKhmerToday();
  const cleaned = normalizeKhmerDigits(rawStr.trim());

  // Matches 31 10 2026 or 31/10/2026 or 31 / 10/2026
  const partsMatch = cleaned.match(/(\d{1,2})[\s\/\-\.]+(\d{1,2})[\s\/\-\.]+(\d{2,4})/);
  if (partsMatch) {
    const day = partsMatch[1].padStart(2, '0');
    const month = partsMatch[2].padStart(2, '0');
    let year = partsMatch[3];
    if (year.length === 2) {
      year = '20' + year;
    }
    return `${year}-${month}-${day}`;
  }

  // Matches ISO 2026-10-30
  const isoMatch = cleaned.match(/(\d{4})[\-\/](\d{1,2})[\-\/](\d{1,2})/);
  if (isoMatch) {
    return `${isoMatch[1]}-${isoMatch[2].padStart(2, '0')}-${isoMatch[3].padStart(2, '0')}`;
  }

  return getKhmerToday();
}

/**
 * Main parser function
 * Takes raw text from Telegram message and extracts all order fields.
 */
function parseOrderText(text) {
  if (!text || typeof text !== 'string') return null;

  const rawLines = text.split('\n').map((l) => l.trim()).filter(Boolean);
  if (rawLines.length === 0) return null;

  let locationText = '';
  let productType = '';
  let customerPhone = '';
  let advisorPhone = '';
  let packageRaw = '';
  let priceRaw = '';
  let deliveryRaw = '';
  let sellerRaw = '';
  let dateRaw = '';

  for (let i = 0; i < rawLines.length; i++) {
    const line = rawLines[i];
    const cleaned = cleanLineText(line);

    // Location: ទីតាំង : ...
    if (/ទីតាំង/i.test(line)) {
      locationText = cleaned.replace(/^ទីតាំង\s*[:៖]?\s*/i, '').trim();
    }
    // Product Type: ប្រភេទ : ...
    else if (/ប្រភេទ/i.test(line)) {
      productType = cleaned.replace(/^ប្រភេទ\s*[:៖]?\s*/i, '').trim();
    }
    // Advisor phone: អ្នកប្រឹក្សា: ...
    else if (/អ្នកប្រឹក្សា/i.test(line)) {
      const match = line.match(/(0\d{8,9})/);
      if (match) {
        advisorPhone = match[1];
      }
    }
    // Customer phone: អ្នកទទួល: ...
    else if (/អ្នកទទួល/i.test(line)) {
      const match = line.match(/(0\d{8,9})/);
      if (match) {
        customerPhone = match[1];
      } else {
        const digits = line.replace(/\D/g, '');
        if (digits.startsWith('0') && (digits.length === 9 || digits.length === 10)) {
          customerPhone = digits;
        }
      }
    }
    // Quantity / Package: ចំនួន: ...
    else if (/ចំនួន/i.test(line)) {
      packageRaw = cleaned.replace(/^ចំនួន\s*[:៖]?\s*/i, '').trim();
    }
    // Price: តម្លៃ: ...
    else if (/តម្លៃ|តំលៃ/i.test(line)) {
      priceRaw = cleaned.replace(/^(តម្លៃ|តំលៃ)\s*[:៖]?\s*/i, '').trim();
    }
    // Delivery: ដាក់តាម : ... ឬ សេវាដឹក
    else if (/ដាក់តាម|សេវាដឹក|ដឹក/i.test(line)) {
      deliveryRaw = cleaned.replace(/^(ដាក់តាម|សេវាដឹក|ដឹក)\s*[:៖]?\s*/i, '').trim();
    }
    // Seller: អ្នកលក់ : ...
    else if (/អ្នកលក់/i.test(line)) {
      sellerRaw = cleaned.replace(/^[\s\S]*?អ្នកលក់\s*[:៖]?\s*/i, '').trim();
    }
    // Date: Date: or Dat: or កាលបរិច្ឆេទ or ថ្ងៃទី or ថ្ងៃ:
    else if (/(?:Date|Dat|កាលបរិច្ឆេទ|ថ្ងៃទី|ថ្ងៃ)\s*[:៖]?/i.test(line)) {
      dateRaw = cleaned.replace(/^[\s\S]*?(?:Date|Dat|កាលបរិច្ឆេទ|ថ្ងៃទី|ថ្ងៃ)\s*[:៖]?\s*/i, '').trim();
    }
  }

  // Fallback for Date if not explicitly matched by label
  if (!dateRaw) {
    for (const line of rawLines) {
      if (/(?:Dat|Date|ថ្ងៃ)/i.test(line) || /\d{1,2}[\/\-\.]\d{1,2}[\/\-\.]\d{2,4}/.test(line)) {
        const dMatch = line.match(/(\d{1,2}[\/\-\.]\d{1,2}[\/\-\.]\d{2,4})/);
        if (dMatch) {
          dateRaw = dMatch[1];
          break;
        }
      }
    }
  }

  // Fallback for customer phone if not found under 'អ្នកទទួល'
  if (!customerPhone) {
    for (const line of rawLines) {
      if (!/អ្នកប្រឹក្សា|adviser/i.test(line)) {
        const phoneMatch = line.match(/\b(0\d{8,9})\b/);
        if (phoneMatch) {
          customerPhone = phoneMatch[1];
          break;
        }
      }
    }
  }

  // Determine Team Leader from the message
  const teamLeader = detectTeamLeader(text, sellerRaw);

  let cleanSeller = normalizeSellerName(sellerRaw);
  const sellerName = cleanSeller;

  // Match Province
  let provinceId = 'phnom_penh';
  let matchedProv = null;
  for (const prov of CAMBODIA_PROVINCES) {
    for (const alias of prov.aliases) {
      if (locationText.includes(alias) || text.includes(alias)) {
        provinceId = prov.id;
        matchedProv = prov;
        break;
      }
    }
    if (matchedProv) break;
  }

  // Clean Destination detail
  let destination = locationText;
  if (matchedProv) {
    destination = destination
      .replace(new RegExp(`ខេត្ត${matchedProv.km}`, 'g'), '')
      .replace(new RegExp(`រាជធានី${matchedProv.km}`, 'g'), '')
      .replace(new RegExp(matchedProv.km, 'g'), '')
      .replace(/^[\s,:-]+|[\s,:-]+$/g, '')
      .trim();
  }
  // Sanitize destination to remove emojis, variation selectors, or lone surrogates
  destination = destination.replace(/[\p{Extended_Pictographic}\uFE0E\uFE0F]/gu, '');
  destination = destination.replace(/^[\s,:-:៖•~`!@$%^&*()+=[\]{}'\"<>?\/]+|[\s,:-:៖•~`!@$%^&*()+=[\]{}'\"<>?\/]+$/g, '').trim();
  if (destination.toWellFormed) {
    destination = destination.toWellFormed();
  }
  if (!destination) {
    destination = matchedProv ? matchedProv.km : 'ភ្នំពេញ';
  }

  // Dynamic Price Extraction from "តម្លៃ: ..."
  let parsedPrice = null;
  if (priceRaw) {
    const normPrice = normalizeKhmerDigits(priceRaw)
      .replace(/[\uFE0E\uFE0F\s]+/g, '')
      .replace(/មុឺន|មឺន|មុឺង|ម៉ឺង|ម៉ឺន/g, 'ម៉ឺន');

    const meunMatch = normPrice.match(/([\d\.]+)\s*ម៉ឺន/i);
    if (meunMatch) {
      const meunVal = parseFloat(meunMatch[1]);
      if (meunVal >= 1000) {
        parsedPrice = Math.round(meunVal / 4000);
      } else {
        parsedPrice = Math.round(meunVal * 2.5);
      }
    }

    const cleanRielPrice = normPrice.replace(/[,]/g, '').replace(/៛|រៀល/g, '');

    if (!parsedPrice) {
      const dollarMatch = cleanRielPrice.match(/(\d+)\s*\$|\$\s*(\d+)/);
      if (dollarMatch) {
        const dVal = parseFloat(dollarMatch[1] || dollarMatch[2]);
        if (dVal === 68 || dVal === 68000) parsedPrice = 17;
        else if (dVal === 60 || dVal === 60000) parsedPrice = 15;
        else parsedPrice = dVal;
      }
    }

    if (!parsedPrice) {
      const poanMatch = cleanRielPrice.match(/([\d\.]+)\s*(?:ពាន់|k\b|k)/i);
      if (poanMatch) {
        const poanVal = parseFloat(poanMatch[1]);
        if (poanVal === 68 || poanVal === 68000) parsedPrice = 17;
        else if (poanVal === 60 || poanVal === 60000) parsedPrice = 15;
        else if (poanVal === 120 || poanVal === 120000) parsedPrice = 30;
        else if (poanVal === 200 || poanVal === 200000) parsedPrice = 50;
        else if (poanVal === 280 || poanVal === 280000) parsedPrice = 70;
        else parsedPrice = Math.round((poanVal * 1000) / 4000);
      }
    }

    if (!parsedPrice) {
      const rielMatch = cleanRielPrice.match(/(\d{4,6})/);
      if (rielMatch) {
        const riels = parseInt(rielMatch[1], 10);
        if (riels >= 10000) {
          if (riels === 68000) parsedPrice = 17;
          else if (riels === 60000) parsedPrice = 15;
          else if (riels === 120000) parsedPrice = 30;
          else if (riels === 200000) parsedPrice = 50;
          else if (riels === 280000) parsedPrice = 70;
          else parsedPrice = Math.round(riels / 4000);
        }
      }
    }

    if (!parsedPrice) {
      const directMatch = cleanRielPrice.match(/(?:^|[^\d])(\d{1,6})(?:$|[^\d])/);
      if (directMatch) {
        const val = parseFloat(directMatch[1]);
        if (val === 68 || val === 68000) parsedPrice = 17;
        else if (val === 60 || val === 60000) parsedPrice = 15;
        else if (val === 120 || val === 120000) parsedPrice = 30;
        else if (val === 200 || val === 200000) parsedPrice = 50;
        else if (val === 280 || val === 280000) parsedPrice = 70;
        else parsedPrice = val;
      }
    }
  }

  // Package & Product Detection:
  const normPkg = normalizeKhmerDigits(packageRaw).toLowerCase();
  const fullTextNorm = normalizeKhmerDigits(text).toLowerCase();

  const hasCanWord =
    normPkg.includes('កំប៉ុង') ||
    normPkg.includes('កំបុង') ||
    normPkg.includes('ថ្នាំ') ||
    normPkg.includes('ឫសដូង') ||
    normPkg.includes('ឬសដូង') ||
    normPkg.includes('បួសដូង') ||
    fullTextNorm.includes('កំប៉ុង') ||
    fullTextNorm.includes('ឫសដូង') ||
    fullTextNorm.includes('ឬសដូង');

  const hasTubeWord =
    normPkg.includes('ទីប') ||
    normPkg.includes('គ្រីម') ||
    normPkg.includes('ក្រីម') ||
    fullTextNorm.includes('ទីប') ||
    fullTextNorm.includes('គ្រីម');

  const hasBothCanAndTube = (hasCanWord && hasTubeWord);

  let explicitCans = 0;
  let explicitTubes = 0;

  const canMatch = normPkg.match(/(\d+)\s*(?:កំប៉ុង|កំបុង|កំប៉ុងថ្នាំ|ថ្នាំ)/);
  if (canMatch) explicitCans = parseInt(canMatch[1], 10);

  const tubeMatch = normPkg.match(/(\d+)\s*(?:ទីប|ទីបគ្រីម|គ្រីម|ក្រីម)/);
  if (tubeMatch) explicitTubes = parseInt(tubeMatch[1], 10);

  const plusMatch = normPkg.match(/(\d+)\s*(?:\+|\+|ថែម)\s*(\d+)/);

  let selectedPkg = null;

  const isExplicitOther =
    normPkg.includes('ផ្សេង') ||
    normPkg.includes('other') ||
    fullTextNorm.includes('ឈុត ផ្សេង') ||
    fullTextNorm.includes('ឈុតផ្សេង');

  if (!isExplicitOther) {
    // 1. Standard Combo Packages (EQUAL PAIRS ONLY: 5+5, 3+3, 2+2, 1+1):
    // Requires EQUAL number of cans and tubes, OR explicit X+X with both can & cream, OR exact standard price
    if (
      (hasBothCanAndTube && explicitCans === 5 && explicitTubes === 5) ||
      (hasBothCanAndTube && plusMatch && plusMatch[1] === '5' && plusMatch[2] === '5') ||
      (parsedPrice === 180 && hasCanWord)
    ) {
      selectedPkg = PACKAGES.find((p) => p.id === 'combo_5_5') || PACKAGES[7];
    } else if (
      (hasBothCanAndTube && explicitCans === 3 && explicitTubes === 3) ||
      (hasBothCanAndTube && plusMatch && plusMatch[1] === '3' && plusMatch[2] === '3') ||
      (parsedPrice === 135 && hasCanWord)
    ) {
      selectedPkg = PACKAGES.find((p) => p.id === 'combo_3_3') || PACKAGES[6];
    } else if (
      (hasBothCanAndTube && explicitCans === 2 && explicitTubes === 2) ||
      (hasBothCanAndTube && plusMatch && plusMatch[1] === '2' && plusMatch[2] === '2') ||
      (parsedPrice === 90 && hasCanWord)
    ) {
      selectedPkg = PACKAGES.find((p) => p.id === 'combo_2_2') || PACKAGES[5];
    } else if (
      (hasBothCanAndTube && explicitCans === 1 && explicitTubes === 1) ||
      (hasBothCanAndTube && plusMatch && plusMatch[1] === '1' && plusMatch[2] === '1') ||
      (parsedPrice === 50 && hasBothCanAndTube)
    ) {
      selectedPkg = PACKAGES.find((p) => p.id === 'combo_1_1') || PACKAGES[4];
    } 
    // 2. Pure Cream Packages: 5+5 ($70), 3+3 ($50), 2+1 ($30), 1 ($17)
    // ONLY matched if it does NOT have can/medicine words
    else if (!hasCanWord) {
      if (normPkg.includes('10') || (plusMatch && plusMatch[1] === '5' && plusMatch[2] === '5') || parsedPrice === 70) {
        selectedPkg = PACKAGES[3]; // set_10 ($70)
      } else if (normPkg.includes('6') || (plusMatch && plusMatch[1] === '3' && plusMatch[2] === '3') || parsedPrice === 50) {
        selectedPkg = PACKAGES[2]; // set_6 ($50)
      } else if (normPkg.includes('2+1') || normPkg.includes('2ថែម1') || (plusMatch && plusMatch[1] === '2' && plusMatch[2] === '1') || normPkg.match(/\b3\s*ទីប/) || normPkg.includes('3 ទីប') || normPkg.includes('៣ ទីប') || parsedPrice === 30) {
        selectedPkg = PACKAGES[1]; // set_3 ($30)
      } else if (((explicitTubes === 1 || normPkg.includes('1ទីប') || normPkg.includes('1 ទីប')) && !plusMatch && !normPkg.match(/\d{2,}/)) || normPkg === '1' || normPkg === '១' || parsedPrice === 17 || parsedPrice === 15) {
        selectedPkg = PACKAGES[0]; // set_1 ($17 or $15)
      }
    }
  }

  // 3. Fallback to "ឈុត ផ្សេងៗ" (Custom Package)
  // Handles:
  // - Unequal cans + cream (e.g. ៣កំប៉ុង+១គ្រីម $113, ២កំប៉ុង+១គ្រីម)
  // - Pure can orders without cream (e.g. ៣កំប៉ុង $100, 1កំប៉ុង)
  // - Custom cream tube counts (e.g. 4 ទីប, 8 ទីប)
  // - Any non-standard packages
  if (!selectedPkg) {
    let finalCans = explicitCans;
    let finalTubes = explicitTubes;

    if (finalCans === 0 && finalTubes === 0) {
      if (plusMatch) {
        if (hasBothCanAndTube) {
          finalCans = parseInt(plusMatch[1], 10);
          finalTubes = parseInt(plusMatch[2], 10);
        } else if (hasCanWord) {
          finalCans = parseInt(plusMatch[1], 10) + parseInt(plusMatch[2], 10);
        } else {
          finalTubes = parseInt(plusMatch[1], 10) + parseInt(plusMatch[2], 10);
        }
      } else {
        const numMatch = normPkg.match(/(\d+)/);
        if (numMatch) {
          const num = parseInt(numMatch[1], 10);
          if (hasCanWord) finalCans = num;
          else finalTubes = num;
        }
      }
    }

    selectedPkg = {
      id: 'set_other',
      tubes: finalTubes,
      cans: finalCans,
      nameKm: 'ឈុត ផ្សេងៗ',
      price: parsedPrice || 0,
    };
  }

  // Apply parsed price or package rules
  if (selectedPkg.id === 'set_1' || (selectedPkg.tubes === 1 && (!selectedPkg.cans || selectedPkg.cans === 0))) {
    selectedPkg = {
      ...selectedPkg,
      id: 'set_1',
      tubes: 1,
      cans: 0,
      nameKm: 'ឈុត ១ ទីប',
      price: (parsedPrice === 15 || parsedPrice === 60) ? 15 : 17,
    };
  } else if (parsedPrice && parsedPrice > 0) {
    selectedPkg = {
      ...selectedPkg,
      price: parsedPrice,
    };
  }

  // Ensure set_1 defaults to 17 if no specific price was parsed
  if (selectedPkg.id === 'set_1' && (!selectedPkg.price || selectedPkg.price <= 0)) {
    selectedPkg = {
      ...selectedPkg,
      price: 17,
    };
  }

  // Delivery Method & COD
  let deliveryMethod = 'company';
  let companyDeliveryType = 'standard';
  let deliveryFee = 2; // Default company standard is $2

  const normDelivery = deliveryRaw.toLowerCase() + ' ' + text.toLowerCase();
  const isMoto = normDelivery.includes('ម៉ូតូ') || normDelivery.includes('moto');
  const isCod = normDelivery.includes('cod') ||
                normDelivery.includes('ប្រមូលប្រាក់') ||
                normDelivery.includes('ប្រមូលលុយ') ||
                normDelivery.includes('ស៊ីអូឌី') ||
                normDelivery.includes('កូដ') ||
                /\bcod\b/i.test(deliveryRaw) ||
                /(?:^|[^\d])3\s*(?:\$|ដុល្លារ)/.test(deliveryRaw) ||
                /\$\s*3(?!\d)/.test(deliveryRaw);
  const isJt = normDelivery.includes('j&t') || normDelivery.includes('jt') || normDelivery.includes('j & t') || normDelivery.includes('j and t') || normDelivery.includes('ជេអេនធី') || normDelivery.includes('ជេអិនធី');

  if (isMoto) {
    deliveryMethod = 'moto';
    companyDeliveryType = 'standard';
    const motoMatch = deliveryRaw.match(/(?:^|[^\d])([23](?:\.5)?)\s*\$|\$\s*([23](?:\.5)?)/);
    deliveryFee = motoMatch ? parseFloat(motoMatch[1] || motoMatch[2]) : 2.0;
  } else {
    deliveryMethod = 'company';
    if (isJt && isCod) {
      companyDeliveryType = 'jt_cod';
      deliveryFee = 3.0;
    } else if (isJt) {
      companyDeliveryType = 'jt';
      deliveryFee = 2.5;
    } else if (isCod) {
      companyDeliveryType = 'cod';
      deliveryFee = 3.0;
    } else {
      companyDeliveryType = 'standard';
      deliveryFee = 2.0;
    }
  }

  // Parse Date
  const date = parseKhmerDate(dateRaw);

  // Parse Payment Status
  let paymentStatus = 'unpaid';
  const normText = text.toLowerCase();
  if (/បានទូទាត់|ទូទាត់រួច|ផ្ទេរប្រាក់រួច|paid|aba|acleda|wing/i.test(normText)) {
    paymentStatus = 'paid';
  } else if (/cod|ប្រមូលប្រាក់/i.test(normText)) {
    paymentStatus = 'unpaid';
  }

  return {
    customerPhone: customerPhone ? customerPhone.trim() : 'N/A',
    advisorPhone: advisorPhone ? advisorPhone.trim() : '',
    productType: productType ? productType.trim() : '',
    provinceId,
    provinceKm: matchedProv ? matchedProv.km : 'ភ្នំពេញ',
    destination: destination ? destination.trim() : 'N/A',
    packageId: selectedPkg.id,
    pkg: selectedPkg,
    deliveryMethod,
    companyDeliveryType,
    deliveryFee,
    sellerName: sellerName.trim(),
    teamLeader,
    date,
    paymentStatus,
    rawText: text,
  };
}

/**
 * Calculates profit and complete order object
 */
function buildCompleteOrder({
  parsed,
  orderNumber,
  sellerRole = 'seller', // 'seller' | 'staff'
  paymentStatus = null,
  teamLeader = null,
}) {
  const { pkg, deliveryMethod, companyDeliveryType, deliveryFee, sellerName, provinceId, destination, customerPhone, advisorPhone, productType, date, rawText } = parsed;

  // Team members sell for themselves (no commission deduction)
  const sellerCommission = 0;

  const tubes = typeof pkg.tubes === 'number' ? pkg.tubes : (pkg.id === 'set_other' ? 0 : 1);
  const cans = typeof pkg.cans === 'number' ? pkg.cans : 0;

  // Cream cost = $3.50/tube, ឫសដូង can cost = $18.00/can
  const productCost = (tubes * 3.5) + (cans * 18.0);
  // Strict Business Invariant: For 1 tube (set_1), price is STRICTLY  or !
  let finalPackageId = pkg.id;
  let finalPrice = pkg.price;
  if ((tubes === 1 && cans === 0) || finalPackageId === 'set_1') {
    finalPackageId = 'set_1';
    finalPrice = (finalPrice === 15 || finalPrice === 60 || finalPrice === 60000) ? 15 : 17;
  }

  const orderProfit = finalPrice - deliveryFee - productCost;

  const timestamp = Date.now();
  const id = `ord_${timestamp}_${Math.random().toString(36).substring(2, 6)}`;

  const cleanDestination = (destination || 'N/A').replace(/[\p{Extended_Pictographic}\uFE0E\uFE0F]/gu, '').toWellFormed().trim();
  const cleanPhone = (customerPhone || 'N/A').toWellFormed().trim();
  const cleanSeller = normalizeSellerName(sellerName || 'ទូទៅ');
  const finalTeamLeader = teamLeader || parsed.teamLeader || detectTeamLeader(cleanSeller, rawText || '');

  return {
    id,
    orderNumber,
    customerPhone: cleanPhone,
    advisorPhone: advisorPhone || '',
    productType: productType || '',
    sellerName: cleanSeller,
    teamLeader: finalTeamLeader,
    sellerRole,
    sellerCommission,
    productCost,
    orderProfit,
    provinceId,
    destination: cleanDestination || 'N/A',
    packageId: finalPackageId,
    tubes,
    cans,
    price: finalPrice,
    deliveryMethod,
    companyDeliveryType,
    deliveryFee,
    date,
    paymentStatus: paymentStatus || parsed.paymentStatus || 'unpaid',
    note: 'បញ្ចូលតាមរយៈ Telegram Chatbot',
    createdBy: 'Telegram Bot',
    updatedAt: new Date().toISOString(),
  };
}

module.exports = {
  CAMBODIA_PROVINCES,
  PACKAGES,
  parseOrderText,
  buildCompleteOrder,
  getKhmerToday,
  normalizeSellerName,
  detectTeamLeader,
};
