/* ============================================================
   PETA PERIKANAN INDONESIA 2024 — app.js
   ============================================================ */

/* ══════════════════════════════════════════
   1. DATA
══════════════════════════════════════════ */
const PROVINSI_DATA = {
  "ACEH":                         { vol: 422025.44,  nilai: 13594766,  spesies: 265 },
  "BALI":                         { vol: 127612.63,  nilai: 2856782,   spesies: 199 },
  "BANTEN":                       { vol: 73739.31,   nilai: 2130323,   spesies: 248 },
  "BENGKULU":                     { vol: 85256.72,   nilai: 2866506,   spesies: 96  },
  "DAERAH ISTIMEWA YOGYAKARTA":   { vol: 6548.37,    nilai: 155119,    spesies: 85  },
  "DKI JAKARTA":                  { vol: 201903.78,  nilai: 5514673,   spesies: 337 },
  "GORONTALO":                    { vol: 129365.45,  nilai: 3165865,   spesies: 125 },
  "JAMBI":                        { vol: 46417.20,   nilai: 1631818,   spesies: 71  },
  "JAWA BARAT":                   { vol: 268078.03,  nilai: 7309408,   spesies: 285 },
  "JAWA TENGAH":                  { vol: 528259.84,  nilai: 8723447,   spesies: 420 },
  "JAWA TIMUR":                   { vol: 619052.89,  nilai: 11022388,  spesies: 359 },
  "KALIMANTAN BARAT":             { vol: 173849.38,  nilai: 5537060,   spesies: 249 },
  "KALIMANTAN SELATAN":           { vol: 169795.66,  nilai: 6551383,   spesies: 115 },
  "KALIMANTAN TENGAH":            { vol: 103774.40,  nilai: 3374304,   spesies: 96  },
  "KALIMANTAN TIMUR":             { vol: 166268.67,  nilai: 6651919,   spesies: 226 },
  "KALIMANTAN UTARA":             { vol: 23510.08,   nilai: 796800,    spesies: 125 },
  "KEPULAUAN BANGKA BELITUNG":    { vol: 236039.22,  nilai: 8091185,   spesies: 230 },
  "KEPULAUAN RIAU":               { vol: 339329.80,  nilai: 10203653,  spesies: 365 },
  "LAMPUNG":                      { vol: 190325.68,  nilai: 4728568,   spesies: 238 },
  "MALUKU":                       { vol: 399142.94,  nilai: 10476381,  spesies: 394 },
  "MALUKU UTARA":                 { vol: 318734.43,  nilai: 7449183,   spesies: 90  },
  "NUSA TENGGARA BARAT":          { vol: 121437.86,  nilai: 2155098,   spesies: 162 },
  "NUSA TENGGARA TIMUR":          { vol: 30318.12,   nilai: 906565,    spesies: 153 },
  "PAPUA":                        { vol: 152927.62,  nilai: 4871193,   spesies: 136 },
  "PAPUA BARAT":                  { vol: 65336.09,   nilai: 3000497,   spesies: 110 },
  "PAPUA BARAT DAYA":             { vol: 85167.76,   nilai: 3395726,   spesies: 156 },
  "PAPUA SELATAN":                { vol: 15371.00,   nilai: 320458,    spesies: 105 },
  "PAPUA TENGAH":                 { vol: 25246.56,   nilai: 1176694,   spesies: 147 },
  "RIAU":                         { vol: 105459.31,  nilai: 3090705,   spesies: 77  },
  "SULAWESI BARAT":               { vol: 71527.30,   nilai: 2004643,   spesies: 69  },
  "SULAWESI SELATAN":             { vol: 466673.30,  nilai: 13106973,  spesies: 185 },
  "SULAWESI TENGAH":              { vol: 268243.06,  nilai: 7558604,   spesies: 156 },
  "SULAWESI TENGGARA":            { vol: 270452.42,  nilai: 7096461,   spesies: 233 },
  "SULAWESI UTARA":               { vol: 336186.52,  nilai: 9660300,   spesies: 182 },
  "SUMATERA BARAT":               { vol: 220024.94,  nilai: 6334004,   spesies: 168 },
  "SUMATERA SELATAN":             { vol: 86366.96,   nilai: 3385137,   spesies: 72  },
  "SUMATERA UTARA":               { vol: 381129.79,  nilai: 11407673,  spesies: 409 }
};

const TOP_FISH_BY_PROV = {
  "ACEH": [{"Jenis_Ikan":"CAKALANG","Volume_ton":53843.62,"Kelompok":"CAKALANG"},{"Jenis_Ikan":"TONGKOL KRAI","Volume_ton":34268.81,"Kelompok":"TONGKOL"},{"Jenis_Ikan":"KEMBUNG GEPENG","Volume_ton":24451.13,"Kelompok":"KEMBUNG"},{"Jenis_Ikan":"TUNA SIRIP KUNING","Volume_ton":21764.40,"Kelompok":"TUNA"},{"Jenis_Ikan":"TONGKOL LISONG","Volume_ton":21668.85,"Kelompok":"TONGKOL"}],
  "BALI": [{"Jenis_Ikan":"LEMURU","Volume_ton":24761.32,"Kelompok":"LEMURU"},{"Jenis_Ikan":"TONGKOL KRAI","Volume_ton":22021.31,"Kelompok":"TONGKOL"},{"Jenis_Ikan":"CAKALANG","Volume_ton":10681.47,"Kelompok":"CAKALANG"},{"Jenis_Ikan":"TUNA SIRIP KUNING","Volume_ton":9933.52,"Kelompok":"TUNA"},{"Jenis_Ikan":"TONGKOL ABU-ABU","Volume_ton":6014.47,"Kelompok":"TONGKOL"}],
  "BANTEN": [{"Jenis_Ikan":"TEMBANG GARIS KUNING","Volume_ton":4610.02,"Kelompok":"LEMURU"},{"Jenis_Ikan":"LAYUR KEPALA BESAR","Volume_ton":3949.41,"Kelompok":"LAYUR"},{"Jenis_Ikan":"CUMI-CUMI","Volume_ton":3367.44,"Kelompok":"CUMI-CUMI"},{"Jenis_Ikan":"KEMBUNG GEPENG","Volume_ton":2654.82,"Kelompok":"KEMBUNG"},{"Jenis_Ikan":"KEMBUNG LELAKI","Volume_ton":2524.19,"Kelompok":"KEMBUNG"}],
  "BENGKULU": [{"Jenis_Ikan":"SELANGET","Volume_ton":2916.82,"Kelompok":"SELANGET"},{"Jenis_Ikan":"LAYUR KEPALA BESAR","Volume_ton":2633.55,"Kelompok":"LAYUR"},{"Jenis_Ikan":"TENGGIRI PAPAN","Volume_ton":2556.57,"Kelompok":"TENGGIRI"},{"Jenis_Ikan":"BAWAL HITAM","Volume_ton":2450.46,"Kelompok":"BAWAL"},{"Jenis_Ikan":"KEMBUNG LELAKI","Volume_ton":2422.39,"Kelompok":"KEMBUNG"}],
  "DAERAH ISTIMEWA YOGYAKARTA": [{"Jenis_Ikan":"TONGKOL LISONG","Volume_ton":1431.84,"Kelompok":"TONGKOL"},{"Jenis_Ikan":"CAKALANG","Volume_ton":927.05,"Kelompok":"CAKALANG"},{"Jenis_Ikan":"LAYANG BENGGOL","Volume_ton":753.27,"Kelompok":"LAYANG"},{"Jenis_Ikan":"TONGKOL KOMO","Volume_ton":596.33,"Kelompok":"TONGKOL"},{"Jenis_Ikan":"LAYUR KEPALA BESAR","Volume_ton":455.30,"Kelompok":"LAYUR"}],
  "DKI JAKARTA": [{"Jenis_Ikan":"CUMI-CUMI","Volume_ton":55444.62,"Kelompok":"CUMI-CUMI"},{"Jenis_Ikan":"CAKALANG","Volume_ton":29172.94,"Kelompok":"CAKALANG"},{"Jenis_Ikan":"TUNA SIRIP KUNING","Volume_ton":11305.85,"Kelompok":"TUNA"},{"Jenis_Ikan":"LAYANG BENGGOL","Volume_ton":8679.26,"Kelompok":"LAYANG"},{"Jenis_Ikan":"TUNA MATA BESAR","Volume_ton":8551.94,"Kelompok":"TUNA"}],
  "GORONTALO": [{"Jenis_Ikan":"TONGKOL ABU-ABU","Volume_ton":21247.88,"Kelompok":"TONGKOL"},{"Jenis_Ikan":"TUNA SIRIP KUNING","Volume_ton":18271.70,"Kelompok":"TUNA"},{"Jenis_Ikan":"CAKALANG","Volume_ton":6224.58,"Kelompok":"CAKALANG"},{"Jenis_Ikan":"SELAR KUNING","Volume_ton":5764.79,"Kelompok":"SELAR"},{"Jenis_Ikan":"KUWE","Volume_ton":5335.15,"Kelompok":"KUWE"}],
  "JAMBI": [{"Jenis_Ikan":"UDANG RONGGENG","Volume_ton":8396.71,"Kelompok":"UDANG"},{"Jenis_Ikan":"SENANGIN EMPAT SURAI","Volume_ton":5654.36,"Kelompok":"KURO"},{"Jenis_Ikan":"UDANG GROGO","Volume_ton":3421.96,"Kelompok":"UDANG"},{"Jenis_Ikan":"KERANG DARAH","Volume_ton":3353.14,"Kelompok":"KERANG"},{"Jenis_Ikan":"UDANG KROSOK KUNING","Volume_ton":2019.73,"Kelompok":"UDANG"}],
  "JAWA BARAT": [{"Jenis_Ikan":"TENGGIRI","Volume_ton":27277.65,"Kelompok":"TENGGIRI"},{"Jenis_Ikan":"TONGKOL ABU-ABU","Volume_ton":26153.17,"Kelompok":"TONGKOL"},{"Jenis_Ikan":"TERI GEPENG","Volume_ton":15152.25,"Kelompok":"TERI"},{"Jenis_Ikan":"KAKAP MERAH PESISIR","Volume_ton":13714.16,"Kelompok":"KAKAP"},{"Jenis_Ikan":"KEMBUNG GEPENG","Volume_ton":11983.43,"Kelompok":"KEMBUNG"}],
  "JAWA TENGAH": [{"Jenis_Ikan":"CUMI-CUMI","Volume_ton":47538.52,"Kelompok":"CUMI-CUMI"},{"Jenis_Ikan":"PEPEREK","Volume_ton":39760.15,"Kelompok":"PEPEREK"},{"Jenis_Ikan":"SWANGGI BINTIK UNGU","Volume_ton":35810.96,"Kelompok":"SWANGGI"},{"Jenis_Ikan":"LAYANG ANGGUR","Volume_ton":31680.49,"Kelompok":"LAYANG"},{"Jenis_Ikan":"KUNIRAN","Volume_ton":31366.02,"Kelompok":"BIJI NANGKA"}],
  "JAWA TIMUR": [{"Jenis_Ikan":"LEMURU","Volume_ton":26589.06,"Kelompok":"LEMURU"},{"Jenis_Ikan":"TEMBANG GARIS KUNING","Volume_ton":26209.34,"Kelompok":"LEMURU"},{"Jenis_Ikan":"CAKALANG","Volume_ton":21348.78,"Kelompok":"CAKALANG"},{"Jenis_Ikan":"LAYANG DELES","Volume_ton":19050.94,"Kelompok":"LAYANG"},{"Jenis_Ikan":"LAYANG BENGGOL","Volume_ton":18778.06,"Kelompok":"LAYANG"}],
  "KALIMANTAN BARAT": [{"Jenis_Ikan":"KEMBUNG GEPENG","Volume_ton":11095.68,"Kelompok":"KEMBUNG"},{"Jenis_Ikan":"CUMI-CUMI","Volume_ton":10609.74,"Kelompok":"CUMI-CUMI"},{"Jenis_Ikan":"TENGGIRI","Volume_ton":6722.93,"Kelompok":"TENGGIRI"},{"Jenis_Ikan":"BAWAL HITAM","Volume_ton":6618.49,"Kelompok":"BAWAL"},{"Jenis_Ikan":"BAWAL PUTIH","Volume_ton":6540.82,"Kelompok":"BAWAL"}],
  "KALIMANTAN SELATAN": [{"Jenis_Ikan":"UDANG DOGOL BELANG","Volume_ton":25804.75,"Kelompok":"UDANG"},{"Jenis_Ikan":"KEMBUNG GEPENG","Volume_ton":23094.42,"Kelompok":"KEMBUNG"},{"Jenis_Ikan":"BAWAL HITAM","Volume_ton":12435.49,"Kelompok":"BAWAL"},{"Jenis_Ikan":"RAJUNGAN BIASA","Volume_ton":9150.32,"Kelompok":"RAJUNGAN"},{"Jenis_Ikan":"TONGKOL ABU-ABU","Volume_ton":8693.97,"Kelompok":"TONGKOL"}],
  "KALIMANTAN TENGAH": [{"Jenis_Ikan":"SEMBILANG ABU-ABU","Volume_ton":9224.75,"Kelompok":"SEMBILANG"},{"Jenis_Ikan":"TENGGIRI","Volume_ton":6201.49,"Kelompok":"TENGGIRI"},{"Jenis_Ikan":"KEMBUNG GEPENG","Volume_ton":5327.59,"Kelompok":"KEMBUNG"},{"Jenis_Ikan":"MANYUNG BESAR","Volume_ton":5032.63,"Kelompok":"MANYUNG"},{"Jenis_Ikan":"BAWAL PUTIH","Volume_ton":4748.85,"Kelompok":"BAWAL"}],
  "KALIMANTAN TIMUR": [{"Jenis_Ikan":"UDANG GROGO","Volume_ton":14520.99,"Kelompok":"UDANG"},{"Jenis_Ikan":"UDANG DOGOL BELANG","Volume_ton":11104.54,"Kelompok":"UDANG"},{"Jenis_Ikan":"TERI BAELAMA","Volume_ton":9007.91,"Kelompok":"TERI"},{"Jenis_Ikan":"LAYANG JEPANG","Volume_ton":7815.23,"Kelompok":"LAYANG"},{"Jenis_Ikan":"BARONANG BINTIK PUTIH","Volume_ton":7259.43,"Kelompok":"BARONANG"}],
  "KALIMANTAN UTARA": [{"Jenis_Ikan":"RUMPUT LAUT","Volume_ton":5125.59,"Kelompok":"RUMPUT LAUT"},{"Jenis_Ikan":"KAKAP MERAH PESISIR","Volume_ton":1005.18,"Kelompok":"KAKAP"},{"Jenis_Ikan":"TERI GEPENG","Volume_ton":950.99,"Kelompok":"TERI"},{"Jenis_Ikan":"UDANG DOGOL BELANG","Volume_ton":883.70,"Kelompok":"UDANG"},{"Jenis_Ikan":"UDANG JERBUNG","Volume_ton":860.21,"Kelompok":"UDANG"}],
  "KEPULAUAN BANGKA BELITUNG": [{"Jenis_Ikan":"CUMI-CUMI","Volume_ton":17067.13,"Kelompok":"CUMI-CUMI"},{"Jenis_Ikan":"RAJUNGAN BIASA","Volume_ton":15061.64,"Kelompok":"RAJUNGAN"},{"Jenis_Ikan":"TENGGIRI","Volume_ton":14553.52,"Kelompok":"TENGGIRI"},{"Jenis_Ikan":"TEMBANG GARIS KUNING","Volume_ton":9294.85,"Kelompok":"LEMURU"},{"Jenis_Ikan":"SELAR KUNING","Volume_ton":8347.39,"Kelompok":"SELAR"}],
  "KEPULAUAN RIAU": [{"Jenis_Ikan":"KERAPU KARANG","Volume_ton":34646.74,"Kelompok":"KERAPU"},{"Jenis_Ikan":"KUWE","Volume_ton":21259.95,"Kelompok":"KUWE"},{"Jenis_Ikan":"KURISI BALI PITA EMAS","Volume_ton":15305.60,"Kelompok":"KAKAP"},{"Jenis_Ikan":"MANYUNG UTIK","Volume_ton":14764.63,"Kelompok":"MANYUNG"},{"Jenis_Ikan":"CUMI-CUMI","Volume_ton":13418.64,"Kelompok":"CUMI-CUMI"}],
  "LAMPUNG": [{"Jenis_Ikan":"KEMBUNG GEPENG","Volume_ton":32748.43,"Kelompok":"KEMBUNG"},{"Jenis_Ikan":"GOLOK-GOLOK","Volume_ton":13947.12,"Kelompok":"GOLOK-GOLOK"},{"Jenis_Ikan":"TERI NASI DEVISI","Volume_ton":12418.87,"Kelompok":"TERI"},{"Jenis_Ikan":"CUMI-CUMI","Volume_ton":12162.36,"Kelompok":"CUMI-CUMI"},{"Jenis_Ikan":"JANGKI KUPU BINTIK HITAM","Volume_ton":11173.49,"Kelompok":"KURISI"}],
  "MALUKU": [{"Jenis_Ikan":"LAYANG JEPANG","Volume_ton":70758.93,"Kelompok":"LAYANG"},{"Jenis_Ikan":"TONGKOL KOMO","Volume_ton":24194.55,"Kelompok":"TONGKOL"},{"Jenis_Ikan":"TUNA SIRIP KUNING","Volume_ton":20300.51,"Kelompok":"TUNA"},{"Jenis_Ikan":"CAKALANG","Volume_ton":17689.67,"Kelompok":"CAKALANG"},{"Jenis_Ikan":"TONGKOL KRAI","Volume_ton":17093.23,"Kelompok":"TONGKOL"}],
  "MALUKU UTARA": [{"Jenis_Ikan":"TUNA SIRIP KUNING","Volume_ton":45138.99,"Kelompok":"TUNA"},{"Jenis_Ikan":"CAKALANG","Volume_ton":25959.47,"Kelompok":"CAKALANG"},{"Jenis_Ikan":"LAYANG BIRU","Volume_ton":23789.06,"Kelompok":"LAYANG"},{"Jenis_Ikan":"KEMBUNG LELAKI","Volume_ton":15798.79,"Kelompok":"KEMBUNG"},{"Jenis_Ikan":"KACI-KACI BIBIR HITAM","Volume_ton":13666.38,"Kelompok":"KAKAP"}],
  "NUSA TENGGARA BARAT": [{"Jenis_Ikan":"RUMPUT LAUT SARGASSUM MUTICUM","Volume_ton":25306.71,"Kelompok":"RUMPUT LAUT"},{"Jenis_Ikan":"TONGKOL KOMO","Volume_ton":8724.26,"Kelompok":"TONGKOL"},{"Jenis_Ikan":"TEMBANG GARIS KUNING","Volume_ton":5397.82,"Kelompok":"LEMURU"},{"Jenis_Ikan":"KEMBUNG GEPENG","Volume_ton":4178.02,"Kelompok":"KEMBUNG"},{"Jenis_Ikan":"CAKALANG","Volume_ton":3805.40,"Kelompok":"CAKALANG"}],
  "NUSA TENGGARA TIMUR": [{"Jenis_Ikan":"KEMBUNG GEPENG","Volume_ton":2160.78,"Kelompok":"KEMBUNG"},{"Jenis_Ikan":"KAKAP MERAH PESISIR","Volume_ton":1970.89,"Kelompok":"KAKAP"},{"Jenis_Ikan":"KERAPU KARANG","Volume_ton":1473.62,"Kelompok":"KERAPU"},{"Jenis_Ikan":"TEMBANG GARIS KUNING","Volume_ton":1255.38,"Kelompok":"LEMURU"},{"Jenis_Ikan":"CUMI-CUMI","Volume_ton":1215.11,"Kelompok":"CUMI-CUMI"}],
  "PAPUA": [{"Jenis_Ikan":"TUNA SIRIP KUNING","Volume_ton":37124.27,"Kelompok":"TUNA"},{"Jenis_Ikan":"CAKALANG","Volume_ton":23908.61,"Kelompok":"CAKALANG"},{"Jenis_Ikan":"KEMBUNG GEPENG","Volume_ton":10770.51,"Kelompok":"KEMBUNG"},{"Jenis_Ikan":"TUNA MATA BESAR","Volume_ton":7837.74,"Kelompok":"TUNA"},{"Jenis_Ikan":"TONGKOL KRAI","Volume_ton":5861.16,"Kelompok":"TONGKOL"}],
  "PAPUA BARAT": [{"Jenis_Ikan":"TENGGIRI","Volume_ton":7405.62,"Kelompok":"TENGGIRI"},{"Jenis_Ikan":"TONGKOL LISONG","Volume_ton":6691.82,"Kelompok":"TONGKOL"},{"Jenis_Ikan":"CAKALANG","Volume_ton":3978.58,"Kelompok":"CAKALANG"},{"Jenis_Ikan":"KEMBUNG GEPENG","Volume_ton":3727.99,"Kelompok":"KEMBUNG"},{"Jenis_Ikan":"KAKAP MERAH PESISIR","Volume_ton":2341.89,"Kelompok":"KAKAP"}],
  "PAPUA BARAT DAYA": [{"Jenis_Ikan":"TENGGIRI BATANG","Volume_ton":10814.95,"Kelompok":"TENGGIRI"},{"Jenis_Ikan":"KERAPU SUNU EKOR PERSEGI","Volume_ton":9408.42,"Kelompok":"KERAPU"},{"Jenis_Ikan":"TUNA SIRIP KUNING","Volume_ton":6374.83,"Kelompok":"TUNA"},{"Jenis_Ikan":"CAKALANG","Volume_ton":5774.06,"Kelompok":"CAKALANG"},{"Jenis_Ikan":"TENGGIRI","Volume_ton":5659.54,"Kelompok":"TENGGIRI"}],
  "PAPUA SELATAN": [{"Jenis_Ikan":"SENANGIN EMPAT SURAI","Volume_ton":3895.75,"Kelompok":"KURO"},{"Jenis_Ikan":"BARAMUNDI","Volume_ton":1146.61,"Kelompok":"KAKAP"},{"Jenis_Ikan":"MANYUNG HITAM","Volume_ton":866.90,"Kelompok":"MANYUNG"},{"Jenis_Ikan":"TIGAWAJA KEKEN","Volume_ton":836.02,"Kelompok":"GULAMAH"},{"Jenis_Ikan":"UDANG WINDU","Volume_ton":726.10,"Kelompok":"UDANG"}],
  "PAPUA TENGAH": [{"Jenis_Ikan":"LEMURU","Volume_ton":3565.93,"Kelompok":"LEMURU"},{"Jenis_Ikan":"TERI","Volume_ton":3081.70,"Kelompok":"TERI"},{"Jenis_Ikan":"LAYANG BENGGOL","Volume_ton":2727.14,"Kelompok":"LAYANG"},{"Jenis_Ikan":"KEMBUNG GEPENG","Volume_ton":1910.68,"Kelompok":"KEMBUNG"},{"Jenis_Ikan":"CAKALANG","Volume_ton":1321.21,"Kelompok":"CAKALANG"}],
  "RIAU": [{"Jenis_Ikan":"KERANG DARAH","Volume_ton":39009.28,"Kelompok":"KERANG"},{"Jenis_Ikan":"KERANG BULU","Volume_ton":9545.93,"Kelompok":"KERANG"},{"Jenis_Ikan":"NOMEI","Volume_ton":5451.11,"Kelompok":"BELOSO"},{"Jenis_Ikan":"SENANGIN EMPAT SURAI","Volume_ton":4561.82,"Kelompok":"KURO"},{"Jenis_Ikan":"BELANAK","Volume_ton":3980.68,"Kelompok":"BELANAK"}],
  "SULAWESI BARAT": [{"Jenis_Ikan":"CAKALANG","Volume_ton":10882.51,"Kelompok":"CAKALANG"},{"Jenis_Ikan":"TONGKOL KRAI","Volume_ton":5940.07,"Kelompok":"TONGKOL"},{"Jenis_Ikan":"LAYANG JEPANG","Volume_ton":4376.05,"Kelompok":"LAYANG"},{"Jenis_Ikan":"KEMBUNG GEPENG","Volume_ton":3568.57,"Kelompok":"KEMBUNG"},{"Jenis_Ikan":"TENGGIRI","Volume_ton":3553.41,"Kelompok":"TENGGIRI"}],
  "SULAWESI SELATAN": [{"Jenis_Ikan":"RAJUNGAN BIASA","Volume_ton":53106.72,"Kelompok":"RAJUNGAN"},{"Jenis_Ikan":"CAKALANG","Volume_ton":23608.28,"Kelompok":"CAKALANG"},{"Jenis_Ikan":"KEMBUNG GEPENG","Volume_ton":20672.83,"Kelompok":"KEMBUNG"},{"Jenis_Ikan":"TONGKOL ABU-ABU","Volume_ton":18784.94,"Kelompok":"TONGKOL"},{"Jenis_Ikan":"TEMBANG GARIS KUNING","Volume_ton":15061.93,"Kelompok":"LEMURU"}],
  "SULAWESI TENGAH": [{"Jenis_Ikan":"CAKALANG","Volume_ton":24572.83,"Kelompok":"CAKALANG"},{"Jenis_Ikan":"TONGKOL KOMO","Volume_ton":22213.29,"Kelompok":"TONGKOL"},{"Jenis_Ikan":"SELAR KUNING","Volume_ton":17092.65,"Kelompok":"SELAR"},{"Jenis_Ikan":"TONGKOL KRAI","Volume_ton":15262.28,"Kelompok":"TONGKOL"},{"Jenis_Ikan":"SELAR BULAT","Volume_ton":9957.99,"Kelompok":"SELAR"}],
  "SULAWESI TENGGARA": [{"Jenis_Ikan":"CAKALANG","Volume_ton":19975.35,"Kelompok":"CAKALANG"},{"Jenis_Ikan":"TUNA SIRIP KUNING","Volume_ton":12215.26,"Kelompok":"TUNA"},{"Jenis_Ikan":"KEMBUNG LELAKI","Volume_ton":9444.52,"Kelompok":"KEMBUNG"},{"Jenis_Ikan":"KEMBUNG GEPENG","Volume_ton":9219.12,"Kelompok":"KEMBUNG"},{"Jenis_Ikan":"TERI GEPENG","Volume_ton":9216.81,"Kelompok":"TERI"}],
  "SULAWESI UTARA": [{"Jenis_Ikan":"CAKALANG","Volume_ton":70154.60,"Kelompok":"CAKALANG"},{"Jenis_Ikan":"TUNA SIRIP KUNING","Volume_ton":52812.55,"Kelompok":"TUNA"},{"Jenis_Ikan":"LAYANG BIRU","Volume_ton":20329.57,"Kelompok":"LAYANG"},{"Jenis_Ikan":"TONGKOL ABU-ABU","Volume_ton":20197.77,"Kelompok":"TONGKOL"},{"Jenis_Ikan":"SELAR KUNING","Volume_ton":18413.14,"Kelompok":"SELAR"}],
  "SUMATERA BARAT": [{"Jenis_Ikan":"TONGKOL KRAI","Volume_ton":16567.21,"Kelompok":"TONGKOL"},{"Jenis_Ikan":"KEMBUNG GEPENG","Volume_ton":14722.58,"Kelompok":"KEMBUNG"},{"Jenis_Ikan":"CAKALANG","Volume_ton":14110.48,"Kelompok":"CAKALANG"},{"Jenis_Ikan":"KUWE","Volume_ton":6825.67,"Kelompok":"KUWE"},{"Jenis_Ikan":"TERI","Volume_ton":6696.44,"Kelompok":"TERI"}],
  "SUMATERA SELATAN": [{"Jenis_Ikan":"SENANGIN EMPAT SURAI","Volume_ton":10153.37,"Kelompok":"KURO"},{"Jenis_Ikan":"SEMBILANG ABU-ABU","Volume_ton":8963.20,"Kelompok":"SEMBILANG"},{"Jenis_Ikan":"TENGGIRI","Volume_ton":5343.21,"Kelompok":"TENGGIRI"},{"Jenis_Ikan":"MUJAER LAUT","Volume_ton":4967.07,"Kelompok":"KAKAP"},{"Jenis_Ikan":"SELAR PAPAN","Volume_ton":4910.08,"Kelompok":"KUWE"}],
  "SUMATERA UTARA": [{"Jenis_Ikan":"KEMBUNG GEPENG","Volume_ton":30961.02,"Kelompok":"KEMBUNG"},{"Jenis_Ikan":"CAKALANG","Volume_ton":16924.16,"Kelompok":"CAKALANG"},{"Jenis_Ikan":"TONGKOL KRAI","Volume_ton":12894.35,"Kelompok":"TONGKOL"},{"Jenis_Ikan":"UDANG GROGO","Volume_ton":12719.74,"Kelompok":"UDANG"},{"Jenis_Ikan":"TENGGIRI","Volume_ton":11879.45,"Kelompok":"TENGGIRI"}]
};

const TOP_SPECIES_NATIONAL = [
  { name:"CAKALANG",          vol:411753.56 },
  { name:"KEMBUNG GEPENG",    vol:287931.15 },
  { name:"TUNA SIRIP KUNING", vol:275391.26 },
  { name:"CUMI-CUMI",         vol:248821.80 },
  { name:"TONGKOL ABU-ABU",   vol:216242.79 },
  { name:"TONGKOL KRAI",      vol:212636.65 },
  { name:"TENGGIRI",          vol:194405.64 },
  { name:"LAYANG JEPANG",     vol:188034.11 },
  { name:"TONGKOL KOMO",      vol:172183.45 },
  { name:"SELAR KUNING",      vol:148362.20 }
];

const TOP_KELOMPOK_NATIONAL = [
  { name:"TONGKOL",  vol:681068.33 },
  { name:"LAYANG",   vol:549553.79 },
  { name:"CAKALANG", vol:411753.56 },
  { name:"KEMBUNG",  vol:396186.32 },
  { name:"KAKAP",    vol:383712.29 },
  { name:"TUNA",     vol:345095.17 },
  { name:"LEMURU",   vol:311867.23 },
  { name:"UDANG",    vol:287017.88 },
  { name:"SELAR",    vol:277734.70 },
  { name:"TERI",     vol:272552.65 }
];
const NAME_MAP = {
  "Aceh":"ACEH","Bali":"BALI","Banten":"BANTEN","Bengkulu":"BENGKULU",
  "Gorontalo":"GORONTALO","Jakarta Raya":"DKI JAKARTA","DKI Jakarta":"DKI JAKARTA",
  "Jambi":"JAMBI","Jawa Barat":"JAWA BARAT","Jawa Tengah":"JAWA TENGAH",
  "Jawa Timur":"JAWA TIMUR","Kalimantan Barat":"KALIMANTAN BARAT",
  "Kalimantan Selatan":"KALIMANTAN SELATAN","Kalimantan Tengah":"KALIMANTAN TENGAH",
  "Kalimantan Timur":"KALIMANTAN TIMUR","Kalimantan Utara":"KALIMANTAN UTARA",
  "Kepulauan Bangka Belitung":"KEPULAUAN BANGKA BELITUNG",
  "Kepulauan Riau":"KEPULAUAN RIAU","Lampung":"LAMPUNG",
  "Maluku":"MALUKU","Maluku Utara":"MALUKU UTARA",
  "Nusa Tenggara Barat":"NUSA TENGGARA BARAT","Nusa Tenggara Timur":"NUSA TENGGARA TIMUR",
  "Papua":"PAPUA","Papua Barat":"PAPUA BARAT","Papua Barat Daya":"PAPUA BARAT DAYA",
  "Papua Selatan":"PAPUA SELATAN","Papua Tengah":"PAPUA TENGAH",
  "Riau":"RIAU","Sulawesi Barat":"SULAWESI BARAT",
  "Sulawesi Selatan":"SULAWESI SELATAN","Sulawesi Tengah":"SULAWESI TENGAH",
  "Sulawesi Tenggara":"SULAWESI TENGGARA","Sulawesi Utara":"SULAWESI UTARA",
  "Sumatera Barat":"SUMATERA BARAT","Sumatera Selatan":"SUMATERA SELATAN",
  "Sumatera Utara":"SUMATERA UTARA",
  "Yogyakarta":"DAERAH ISTIMEWA YOGYAKARTA",
  "DI Yogyakarta":"DAERAH ISTIMEWA YOGYAKARTA"
};


/* ══════════════════════════════════════════
   2. STATE
══════════════════════════════════════════ */
let mapInstance    = null;
let geojsonLayer   = null;
let fishDonutChart = null;
let currentMode    = "volume";
let currentSort    = "volume";

// Compare state
let compareMode    = false;
let compareA       = null;
let compareB       = null;

const sortedByVol = Object.entries(PROVINSI_DATA)
  .sort((a, b) => b[1].vol - a[1].vol);

/* ══════════════════════════════════════════
   3. HELPERS
══════════════════════════════════════════ */
function fmt(n, dec = 0) {
  return Number(n).toLocaleString("id-ID", { maximumFractionDigits: dec });
}
function titleCase(str) {
  if (!str) return "";
  return str.toLowerCase().replace(/\b\w/g, c => c.toUpperCase());
}
function resolveProvName(geoName) {
  if (!geoName) return null;
  if (NAME_MAP[geoName]) return NAME_MAP[geoName];
  const up = geoName.toUpperCase();
  if (PROVINSI_DATA[up]) return up;
  for (const k in NAME_MAP) {
    if (geoName.toLowerCase().includes(k.toLowerCase()) ||
        k.toLowerCase().includes(geoName.toLowerCase())) {
      return NAME_MAP[k];
    }
  }
  return null;
}

/* ══════════════════════════════════════════
   4. COLOR SCALE (bright ocean palette)
══════════════════════════════════════════ */
const COLOR_SCALES = {
  volume:  [[100000,"#0369a1"],[200000,"#0284c7"],[350000,"#06b6d4"],[500000,"#22d3ee"]],
  nilai:   [[2000000,"#0369a1"],[4000000,"#0284c7"],[7000000,"#06b6d4"],[11000000,"#22d3ee"]],
  spesies: [[100,"#0369a1"],[150,"#0284c7"],[250,"#06b6d4"],[350,"#22d3ee"]]
};
const LEGEND_LABELS = {
  volume:  ["< 100K","100K – 200K","200K – 350K","350K – 500K","> 500K"],
  nilai:   ["< 2 Jt","2 – 4 Jt","4 – 7 Jt","7 – 11 Jt","> 11 Jt"],
  spesies: ["< 100","100 – 150","150 – 250","250 – 350","> 350"]
};
const LEGEND_TITLES = {
  volume:  "Volume Produksi (ton)",
  nilai:   "Nilai Produksi (Rp Jt)",
  spesies: "Keragaman Spesies"
};

function getColor(provKey) {
  const d = PROVINSI_DATA[provKey];
  if (!d) return "#bae6fd";
  const scale = COLOR_SCALES[currentMode];
  const v = currentMode === "volume" ? d.vol
           : currentMode === "nilai"  ? d.nilai
           : d.spesies;
  for (const [threshold, color] of scale) {
    if (v < threshold) return color;
  }
  return "#38bdf8";
}

function updateLegend() {
  document.getElementById("legend-title").textContent = LEGEND_TITLES[currentMode];
  const labels = LEGEND_LABELS[currentMode];
  document.querySelectorAll("#legend-items .legend-item").forEach((el, i) => {
    const spans = el.querySelectorAll("span");
    if (spans[1]) spans[1].textContent = labels[i];
  });
}

/* ══════════════════════════════════════════
   5. PARTICLES
══════════════════════════════════════════ */
function spawnParticles() {
  const wrap = document.getElementById("particles");
  for (let i = 0; i < 24; i++) {
    const p = document.createElement("div");
    p.className = "particle";
    const size = 2 + Math.random() * 4;
    p.style.cssText = `
      left:${Math.random()*100}%;
      width:${size}px;height:${size}px;
      animation-duration:${8+Math.random()*10}s;
      animation-delay:${Math.random()*12}s;
    `;
    wrap.appendChild(p);
  }
}

/* ══════════════════════════════════════════
   6. LEAFLET MAP
══════════════════════════════════════════ */
function initMap() {
  mapInstance = L.map("map", {
    center:[-2.5,118], zoom:5,
    minZoom:4, maxZoom:9,
    zoomControl:true,
    scrollWheelZoom:true,
    attributionControl:false
  });

  // Light ocean basemap
  L.tileLayer(
    "https://{s}.basemaps.cartocdn.com/dark_nolabels/{z}/{x}/{y}{r}.png",
    { maxZoom:19, subdomains:"abcd" }
  ).addTo(mapInstance);

  L.control.attribution({ prefix:false, position:"bottomright" })
    .addAttribution('© <a href="https://carto.com">CARTO</a>')
    .addTo(mapInstance);

  fetchAndRenderGeoJSON();
}

function fetchAndRenderGeoJSON() {
  const urls = [
    "https://raw.githubusercontent.com/superpikar/indonesia-geojson/master/indonesia.geojson",
    "https://raw.githubusercontent.com/ans-4175/peta-indonesia-geojson/master/indonesia-prov.geojson"
  ];
  tryFetch(urls, 0);
}

function tryFetch(urls, idx) {
  if (idx >= urls.length) {
    document.getElementById("loading").innerHTML =
      '<div style="color:#f97316;font-size:1rem;padding:2rem;text-align:center">' +
      '⚠️ Gagal memuat data peta.<br>Periksa koneksi internet lalu refresh halaman.</div>';
    return;
  }
  fetch(urls[idx])
    .then(r => { if (!r.ok) throw new Error(); return r.json(); })
    .then(data => { renderGeoJSON(data); hideLoading(); })
    .catch(() => tryFetch(urls, idx+1));
}

function hideLoading() {
  const el = document.getElementById("loading");
  el.classList.add("fade-out");
  setTimeout(() => el.remove(), 600);
}

function renderGeoJSON(data) {
  data.features.forEach(f => {
    const raw = f.properties.state || f.properties.name
             || f.properties.NAME_1 || f.properties.PROVINSI || "";
    f.properties._key = resolveProvName(raw);
    f.properties._raw = raw;
  });
  geojsonLayer = L.geoJSON(data, {
    style: f => styleFeature(f),
    onEachFeature: wireEvents
  }).addTo(mapInstance);
}

function styleFeature(feature) {
  return {
    fillColor:   getColor(feature.properties._key),
    fillOpacity: 0.72,
    color:       "rgba(3,105,161,0.30)",
    weight:      0.8
  };
}

function wireEvents(feature, layer) {
  const key  = feature.properties._key;
  const d    = key ? PROVINSI_DATA[key] : null;
  const name = titleCase(key || feature.properties._raw || "");

  layer.bindTooltip(
    `<strong>${name}</strong><br>` +
    (d ? `🐟 ${fmt(d.vol)} ton &nbsp;|&nbsp; 💰 Rp ${fmt(d.nilai)} Jt` : "Data tidak tersedia"),
    { sticky:true, direction:"top" }
  );

  layer.on({
    mouseover(e) {
      if (!compareMode) {
        e.target.setStyle({ weight:2.5, color:"#06b6d4", fillOpacity:0.90 });
        e.target.bringToFront();
      }
    },
    mouseout(e)  { if (!compareMode) geojsonLayer.resetStyle(e.target); },
    click(e) {
      if (compareMode) {
        handleCompareClick(key, name, d);
      } else {
        if (key) showProvDetail(key);
        mapInstance.fitBounds(e.target.getBounds(), { padding:[50,50] });
      }
    }
  });
}

function repaintMap() {
  if (!geojsonLayer) return;
  geojsonLayer.eachLayer(l =>
    l.setStyle({ fillColor: getColor(l.feature.properties._key) })
  );
}

function setMode(mode) {
  currentMode = mode;
  document.querySelectorAll(".mode-btn").forEach(b =>
    b.classList.toggle("active", b.dataset.mode === mode)
  );
  repaintMap();
  updateLegend();
}

/* ══════════════════════════════════════════
   7. PROVINCE DETAIL
══════════════════════════════════════════ */
function showProvDetail(pn) {
  const d = PROVINSI_DATA[pn];
  if (!d) return;

  // Open dashboard if hidden
  const panel = document.getElementById("dashboard-panel");
  if (panel.classList.contains("hidden")) {
    toggleDashboard();
  }
  switchTab("detail");
  document.getElementById("detail-placeholder").classList.add("hidden");
  document.getElementById("detail-content").classList.remove("hidden");

  const rank = sortedByVol.findIndex(([k]) => k === pn) + 1;
  document.getElementById("d-name").textContent     = titleCase(pn);
  document.getElementById("d-rank").textContent     = `🏆 Peringkat #${rank} Produksi Nasional`;
  document.getElementById("d-vol").textContent      = fmt(d.vol);
  document.getElementById("d-nilai").textContent    = fmt(d.nilai);
  document.getElementById("d-spesies").textContent  = d.spesies;

  const avgPrice = Math.round((d.nilai * 1e6) / (d.vol * 1000));
  document.getElementById("d-harga").textContent = "Rp " + fmt(avgPrice);

  buildFishList(pn);
  buildDonutChart(pn);
}

function buildFishList(pn) {
  const list = document.getElementById("d-fish-list");
  list.innerHTML = "";
  const fishes = TOP_FISH_BY_PROV[pn] || [];
  const maxV   = fishes[0]?.Volume_ton || 1;
  const rankClass = ["gold","silver","bronze","",""];

  fishes.forEach((f, i) => {
    const pct = ((f.Volume_ton / maxV) * 100).toFixed(1);
    const div = document.createElement("div");
    div.className = "fish-item";
    div.innerHTML = `
      <div class="fish-rank ${rankClass[i]}">${i+1}</div>
      <div class="fish-info">
        <div class="fish-name">${titleCase(f.Jenis_Ikan)}</div>
        <div class="fish-group">${f.Kelompok}</div>
        <div class="vol-bar-wrap"><div class="vol-bar" style="width:${pct}%"></div></div>
      </div>
      <div class="fish-volume">${fmt(f.Volume_ton)} ton</div>
    `;
    list.appendChild(div);
  });
}

function buildDonutChart(pn) {
  const fishes = TOP_FISH_BY_PROV[pn] || [];
  const kelMap = {};
  fishes.forEach(f => { kelMap[f.Kelompok] = (kelMap[f.Kelompok] || 0) + f.Volume_ton; });

  const ctx = document.getElementById("fish-donut").getContext("2d");
  if (fishDonutChart) fishDonutChart.destroy();

  fishDonutChart = new Chart(ctx, {
    type: "doughnut",
    data: {
      labels: Object.keys(kelMap).map(titleCase),
      datasets: [{
        data: Object.values(kelMap),
        backgroundColor: ["#06b6d4","#f59e0b","#0369a1","#f97316","#0284c7","#22d3ee"],
        borderWidth: 2, borderColor: "rgba(255,255,255,0.6)",
        hoverOffset: 6
      }]
    },
    options: {
      plugins: {
        legend: {
          position:"bottom",
          labels:{ color:"#ffffff", font:{ family:"DM Sans", size:10 }, boxWidth:12, padding:10 }
        }
      },
      cutout:"64%"
    }
  });
}

/* ══════════════════════════════════════════
   8. RANKING TAB
══════════════════════════════════════════ */
function renderRanking() {
  const sorted = Object.entries(PROVINSI_DATA).sort((a, b) => {
    if (currentSort === "volume")  return b[1].vol   - a[1].vol;
    if (currentSort === "nilai")   return b[1].nilai - a[1].nilai;
    return b[1].spesies - a[1].spesies;
  });

  const maxVal = currentSort === "volume"  ? sorted[0][1].vol
               : currentSort === "nilai"   ? sorted[0][1].nilai
               : sorted[0][1].spesies;

  const list = document.getElementById("ranking-list");
  list.innerHTML = "";

  sorted.forEach(([pn, d], i) => {
    const val   = currentSort === "volume" ? d.vol : currentSort === "nilai" ? d.nilai : d.spesies;
    const pct   = ((val / maxVal) * 100).toFixed(1);
    const label = currentSort === "volume" ? fmt(val) + " ton"
                : currentSort === "nilai"  ? "Rp " + fmt(val) + " Jt"
                : val + " sp.";

    const item = document.createElement("div");
    item.className = "rank-item";
    item.innerHTML = `
      <div class="rank-fill" style="width:${pct}%"></div>
      <div class="rank-num ${i < 3 ? "top3" : ""}">${i+1}</div>
      <div class="rank-name">${titleCase(pn)}</div>
      <div class="rank-val">${label}</div>
    `;
    item.addEventListener("click", () => focusProvince(pn));
    list.appendChild(item);
  });
}

function focusProvince(pn) {
  showProvDetail(pn);
  if (!geojsonLayer) return;
  geojsonLayer.eachLayer(layer => {
    if (layer.feature.properties._key === pn) {
      mapInstance.fitBounds(layer.getBounds(), { padding:[60,60] });
      layer.setStyle({ weight:2.5, color:"#06b6d4", fillOpacity:0.95 });
      setTimeout(() => geojsonLayer.resetStyle(layer), 2200);
    }
  });
}

/* ══════════════════════════════════════════
   9. ANALISIS TAB
══════════════════════════════════════════ */
function buildNationalCharts() {
  new Chart(document.getElementById("top-species-chart").getContext("2d"), {
    type: "bar",
    data: {
      labels: TOP_SPECIES_NATIONAL.map(d => titleCase(d.name)),
      datasets: [{
        data: TOP_SPECIES_NATIONAL.map(d => d.vol),
        backgroundColor: TOP_SPECIES_NATIONAL.map((_, i) =>
          `hsla(${195 + i * 8}, 80%, ${42 + i * 2}%, 0.82)`),
        borderRadius: 5, borderSkipped: false
      }]
    },
    options: {
      indexAxis:"y",
      plugins:{ legend:{ display:false } },
      scales:{
        x:{ ticks:{ color:"#ffffff", font:{size:9}, callback:v=>(v/1000).toFixed(0)+"K" }, grid:{ color:"rgba(255, 255, 255, 0.08)" } },
        y:{ ticks:{ color:"#ffffff", font:{size:9.5} }, grid:{ display:false } }
      }
    }
  });

  new Chart(document.getElementById("kelompok-chart").getContext("2d"), {
    type: "bar",
    data: {
      labels: TOP_KELOMPOK_NATIONAL.map(d => titleCase(d.name)),
      datasets: [{
        data: TOP_KELOMPOK_NATIONAL.map(d => d.vol),
        backgroundColor: ["#f59e0b","#06b6d4","#f97316","#0f8aff","#22d3ee","#38bdf8","#10b981","#0369a1","#0284c7","#93c5fd"],
        borderRadius: 6, borderSkipped: false
      }]
    },
    options: {
      plugins:{ legend:{ display:false } },
      scales:{
        y:{ ticks:{ color:"#ffffff", font:{size:9}, callback:v=>(v/1000).toFixed(0)+"K" }, grid:{ color:"rgba(255, 255, 255, 0.08)" } },
        x:{ ticks:{ color:"#ffffff", font:{size:9} }, grid:{ display:false } }
      }
    }
  });
}

/* ══════════════════════════════════════════
   10. TABS
══════════════════════════════════════════ */
function switchTab(id) {
  document.querySelectorAll(".tab-btn").forEach(b =>
    b.classList.toggle("active", b.dataset.tab === id)
  );
  document.querySelectorAll(".tab-pane").forEach(p => {
    p.classList.toggle("hidden", p.id !== "tab-" + id);
    p.classList.toggle("active", p.id === "tab-" + id);
  });
}

/* ══════════════════════════════════════════
   11. DASHBOARD TOGGLE
══════════════════════════════════════════ */
function toggleDashboard() {
  const panel = document.getElementById("dashboard-panel");
  const btn   = document.getElementById("dashboard-toggle");
  const hidden = panel.classList.toggle("hidden");
  btn.classList.toggle("active", !hidden);
  btn.textContent = hidden ? "📊 Dashboard" : "📊 Dashboard";
  if (mapInstance) setTimeout(() => mapInstance.invalidateSize(), 350);
}

/* ══════════════════════════════════════════
   12. SEARCH BAR
══════════════════════════════════════════ */
function initSearch() {
  const input    = document.getElementById("search-input");
  const dropdown = document.getElementById("search-dropdown");

  const allProvs = Object.keys(PROVINSI_DATA);

  input.addEventListener("input", () => {
    const q = input.value.trim().toLowerCase();
    if (!q) { dropdown.classList.add("hidden"); return; }

    const matches = allProvs.filter(p =>
      p.toLowerCase().includes(q) ||
      titleCase(p).toLowerCase().includes(q)
    );

    if (matches.length === 0) { dropdown.classList.add("hidden"); return; }

    dropdown.innerHTML = matches.slice(0, 8).map(pn => {
      const d = PROVINSI_DATA[pn];
      return `
        <div class="search-item" data-pn="${pn}">
          <div class="search-item-icon">🌊</div>
          <div>
            <div class="search-item-name">${titleCase(pn)}</div>
            <div class="search-item-sub">${fmt(d.vol)} ton · ${d.spesies} komoditas</div>
          </div>
        </div>
      `;
    }).join("");
    dropdown.classList.remove("hidden");

    dropdown.querySelectorAll(".search-item").forEach(el => {
      el.addEventListener("click", () => {
        const pn = el.dataset.pn;
        input.value = titleCase(pn);
        dropdown.classList.add("hidden");
        focusProvince(pn);
      });
    });
  });

  input.addEventListener("blur", () => {
    setTimeout(() => dropdown.classList.add("hidden"), 200);
  });

  input.addEventListener("focus", () => {
    if (input.value.trim()) input.dispatchEvent(new Event("input"));
  });

  document.addEventListener("keydown", e => {
    if (e.key === "/" && document.activeElement !== input) {
      e.preventDefault(); input.focus();
    }
    if (e.key === "Escape") {
      input.blur(); dropdown.classList.add("hidden");
    }
  });
}

/* ══════════════════════════════════════════
   13. COMPARE FEATURE
══════════════════════════════════════════ */
function toggleCompare() {
  compareMode = !compareMode;
  const btn = document.getElementById("compare-toggle");
  const bar = document.getElementById("compare-bar");
  btn.classList.toggle("active", compareMode);
  bar.classList.toggle("hidden", !compareMode);

  if (compareMode) {
    // Clear previous
    compareA = null; compareB = null;
    resetSlot("a"); resetSlot("b");
    document.getElementById("compare-grid").classList.add("hidden");
    document.getElementById("compare-hint").textContent = "Klik pada dua provinsi untuk membandingkan data";
    // Close dashboard to give more map space
    const panel = document.getElementById("dashboard-panel");
    if (!panel.classList.contains("hidden")) toggleDashboard();
  }
}

function handleCompareClick(key, name, d) {
  if (!key || !d) return;
  if (!compareA) {
    compareA = { key, name, d };
    setSlot("a", compareA);
    document.getElementById("compare-hint").textContent = "Sekarang klik provinsi kedua di peta";
  } else if (!compareB && key !== compareA.key) {
    compareB = { key, name, d };
    setSlot("b", compareB);
    renderCompareGrid();
  } else if (key === compareA.key) {
    // reset A
    compareA = null; compareB = null;
    resetSlot("a"); resetSlot("b");
    document.getElementById("compare-grid").classList.add("hidden");
    document.getElementById("compare-hint").textContent = "Klik pada dua provinsi untuk membandingkan data";
  }
}

function setSlot(slot, prov) {
  const el = document.getElementById("slot-" + slot);
  el.classList.add("filled");
  const color = slot === "a" ? "#06b6d4" : "#f97316";
  el.innerHTML = `
    <div>
      <div class="compare-slot-name" style="color:${color}">${prov.name}</div>
      <div class="compare-slot-val">${fmt(prov.d.vol)} ton</div>
    </div>
    <button class="compare-slot-clear" onclick="clearSlot('${slot}')">✕</button>
  `;
}

function resetSlot(slot) {
  const el = document.getElementById("slot-" + slot);
  el.classList.remove("filled");
  el.innerHTML = `<span>Klik provinsi ${slot === "a" ? "pertama" : "kedua"} di peta</span>`;
}

function clearSlot(slot) {
  if (slot === "a") { compareA = null; resetSlot("a"); }
  if (slot === "b") { compareB = null; resetSlot("b"); }
  document.getElementById("compare-grid").classList.add("hidden");
  document.getElementById("compare-hint").textContent = "Klik pada dua provinsi untuk membandingkan data";
}

function renderCompareGrid() {
  if (!compareA || !compareB) return;
  const a = compareA.d, b = compareB.d;
  const grid = document.getElementById("compare-grid");

  const metrics = [
    { label:"Volume (ton)", va: fmt(a.vol), vb: fmt(b.vol), winner: a.vol > b.vol ? "a" : "b" },
    { label:"Nilai (Rp Jt)", va: fmt(a.nilai), vb: fmt(b.nilai), winner: a.nilai > b.nilai ? "a" : "b" },
    { label:"Komoditas", va: a.spesies, vb: b.spesies, winner: a.spesies > b.spesies ? "a" : "b" },
    {
      label:"Harga /kg",
      va: "Rp " + fmt(Math.round((a.nilai*1e6)/(a.vol*1000))),
      vb: "Rp " + fmt(Math.round((b.nilai*1e6)/(b.vol*1000))),
      winner: ((a.nilai*1e6)/(a.vol*1000)) > ((b.nilai*1e6)/(b.vol*1000)) ? "a" : "b"
    }
  ];

  grid.innerHTML = metrics.map(m => `
    <div class="compare-metric">
      <div class="compare-metric-label">${m.label}</div>
      <div class="compare-metric-row">
        <span class="compare-val-a">${m.va}</span>
        <span class="compare-sep">vs</span>
        <span class="compare-val-b">${m.vb}</span>
      </div>
      <span class="compare-winner">${m.winner === "a" ? "▲ " + compareA.name : "▲ " + compareB.name}</span>
    </div>
  `).join("");

  grid.classList.remove("hidden");
  document.getElementById("compare-hint").textContent = "";
}

/* ══════════════════════════════════════════
   14. EVENT WIRING
══════════════════════════════════════════ */
function wireUI() {
  document.querySelectorAll(".tab-btn").forEach(btn =>
    btn.addEventListener("click", () => switchTab(btn.dataset.tab))
  );
  document.querySelectorAll(".mode-btn").forEach(btn =>
    btn.addEventListener("click", () => setMode(btn.dataset.mode))
  );
  document.querySelectorAll(".sort-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      currentSort = btn.dataset.sort;
      document.querySelectorAll(".sort-btn").forEach(b =>
        b.classList.toggle("active", b.dataset.sort === currentSort)
      );
      renderRanking();
    });
  });
  document.getElementById("reset-zoom").addEventListener("click", () =>
    mapInstance.setView([-2.5, 118], 5)
  );
  document.getElementById("dashboard-toggle").addEventListener("click", toggleDashboard);
  document.getElementById("compare-toggle").addEventListener("click", toggleCompare);
  document.getElementById("compare-close").addEventListener("click", () => {
    compareMode = false;
    document.getElementById("compare-toggle").classList.remove("active");
    document.getElementById("compare-bar").classList.add("hidden");
    compareA = null; compareB = null;
  });
}

/* ══════════════════════════════════════════
   15. SPLASH → APP
══════════════════════════════════════════ */
function startApp() {
  const splash = document.getElementById("splash-screen");
  splash.classList.add("exit");
  setTimeout(() => {
    splash.style.display = "none";
    if (mapInstance) mapInstance.invalidateSize();
  }, 750);
}

/* ══════════════════════════════════════════
   16. BOOT
══════════════════════════════════════════ */
document.addEventListener("DOMContentLoaded", () => {
  spawnParticles();
  wireUI();
  initMap();
  initSearch();
  renderRanking();
  buildNationalCharts();
});