import {mountTool,specs} from './notes-tools.mjs';
import {revisionModels} from './revision-models.mjs';
import {mountArtifact} from './courses/ELL1000/studio/course.mjs';
import {labs} from './courses/PYL1002/labs.mjs';
import {renderLab} from './courses/PYL1002/studio.mjs';
export function mountRevisionTool(b,p,e,prose){
 const id=b.modelId;
 if(id.startsWith('ell1000-tool-'))return mountArtifact(id,p);
 if(id.startsWith('pyl:'))return renderLab(labs[Number(id.slice(4))],p);
 if(revisionModels[id]&&!specs[id])specs[id]=revisionModels[id];
 if(!specs[id])throw Error('Unknown revision model: '+id);
 // Imported titles can carry the authoring word "specification" or be a widget readout ("4.16×").
 let title=String(b.value).replace(/^specification\s*[—:-]\s*/i,'');
 if(!/[A-Za-z]{3}/.test(title))title=specs[id].title;
 return mountTool({toolId:id,title,description:[]},p,e,prose);
}
