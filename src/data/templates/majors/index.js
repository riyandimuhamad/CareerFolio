// Template per jurusan, dikelompokkan per rumpun.
import kesehatan from './kesehatan.js';
import pertanian from './pertanian.js';
import teknik from './teknik.js';
import komputer from './komputer.js';
import mipa from './mipa.js';
import hukum from './hukum.js';
import bahasa from './bahasa.js';
import pendidikan from './pendidikan.js';
import ekonomi from './ekonomi.js';
import seni from './seni.js';
import agama from './agama.js';

export const MAJOR_TEMPLATES = [
  ...kesehatan, ...pertanian, ...teknik, ...komputer, ...mipa, ...hukum,
  ...bahasa, ...pendidikan, ...ekonomi, ...seni, ...agama,
];
