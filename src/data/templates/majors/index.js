// Template per jurusan, dikelompokkan per rumpun.
// File "-2" berisi jurusan tambahan dari rumpun yang sama.
import kesehatan from './kesehatan.js';
import kesehatan2 from './kesehatan-2.js';
import pertanian from './pertanian.js';
import pertanian2 from './pertanian-2.js';
import teknik from './teknik.js';
import teknik2 from './teknik-2.js';
import komputer from './komputer.js';
import komputer2 from './komputer-2.js';
import mipa from './mipa.js';
import mipa2 from './mipa-2.js';
import hukum from './hukum.js';
import hukum2 from './hukum-2.js';
import bahasa from './bahasa.js';
import bahasa2 from './bahasa-2.js';
import pendidikan from './pendidikan.js';
import pendidikan2 from './pendidikan-2.js';
import ekonomi from './ekonomi.js';
import ekonomi2 from './ekonomi-2.js';
import seni from './seni.js';
import seni2 from './seni-2.js';
import agama from './agama.js';
import agama2 from './agama-2.js';

export const MAJOR_TEMPLATES = [
  ...kesehatan, ...kesehatan2,
  ...pertanian, ...pertanian2,
  ...teknik, ...teknik2,
  ...komputer, ...komputer2,
  ...mipa, ...mipa2,
  ...hukum, ...hukum2,
  ...bahasa, ...bahasa2,
  ...pendidikan, ...pendidikan2,
  ...ekonomi, ...ekonomi2,
  ...seni, ...seni2,
  ...agama, ...agama2,
];
