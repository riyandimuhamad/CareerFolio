import Editorial from './styles/Editorial';
import Clinical from './styles/Clinical';
import Blueprint from './styles/Blueprint';
import FieldJournal from './styles/FieldJournal';
import Metrics from './styles/Metrics';
import Studio from './styles/Studio';
import Academic from './styles/Academic';
import Community from './styles/Community';
import Swiss from './styles/Swiss';
import Stage from './styles/Stage';
import Terminal from './styles/Terminal';
import { THEMES } from '../../data/templates/themes';
import { themeVars, useThemeFonts } from './shared';

const STYLES = {
  editorial: Editorial,
  clinical: Clinical,
  blueprint: Blueprint,
  field: FieldJournal,
  metrics: Metrics,
  studio: Studio,
  academic: Academic,
  community: Community,
  swiss: Swiss,
  stage: Stage,
  terminal: Terminal,
};

/** Render template jurusan: gaya + tema (palet & huruf) + isi. */
export default function PortfolioRenderer({ template }) {
  const theme = THEMES[template.theme];
  const fonts = theme.fonts;
  useThemeFonts([fonts.displayQuery, fonts.bodyQuery, fonts.monoQuery]);
  const Style = STYLES[theme.style];
  return (
    <div style={themeVars(theme)} className="pf" lang="id">
      <Style content={template.content} theme={theme} />
    </div>
  );
}
