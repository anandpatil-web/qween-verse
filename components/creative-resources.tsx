import { ExternalLink, Palette } from 'lucide-react';
import { creativeResources } from '@/config/resources';
export default function CreativeResources({compact=false}:{compact?:boolean}) {
  return <section className="content-section">
    {!compact&&<div className="section-intro"><div className="eyebrow">A SHARED CREATIVE SPACE</div><div><h2>The original, always at hand.</h2><p>Keep shared creative designs close to the brand guidelines. This reference opens the exact Canva design you supplied; access stays managed in Canva.</p></div></div>}
    {compact&&<h3>Shared creative references</h3>}
    {creativeResources.filter(resource=>compact||resource.provider==='Canva').map(resource=><article className="creative-resource" key={resource.id}><div className="creative-resource-mark"><Palette size={28} strokeWidth={1.2}/><span>{resource.provider}</span></div><div className="creative-resource-copy"><div className="eyebrow">{resource.kind}</div><h3>{resource.title}</h3><p>{resource.description}</p><a href={resource.url} target="_blank" rel="noopener noreferrer" className="button dark">Open in {resource.provider}<ExternalLink size={13}/></a></div></article>)}
    {!compact&&<p className="inspector-note">This is a source link. The design’s contents have not been imported into the brand book.</p>}
  </section>;
}
