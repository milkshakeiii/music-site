// Tracks that can go on a custom demo page (/demo/) and in the link maker (/demo/make/).
// `id` is what appears in links, so don't rename one after a link using it has been sent.
window.DEMO={
  tracks:[
    {id:'posthistory',   title:'Posthistory',                            src:'/audio/demos/posthistory.mp3',                   dur:436},
    {id:'twen',          title:'Twen, Dew Collector',                    src:'/audio/demos/twen-dew-collector.mp3',            dur:288},
    {id:'maple',         title:'The Corner of Maple St. and the Future', src:'/audio/worlds/marvelous.mp3',                    dur:289},
    {id:'look-beyond',   title:'Look Beyond',                            src:'/audio/demos/look-beyond.mp3',                   dur:264},
    {id:'vesta',         title:'Vesta',                                  src:'/audio/demos/vesta.mp3',                         dur:364},
    {id:'beta',          title:'Beta',                                   src:'/audio/demos/beta.mp3',                          dur:332},
    {id:'inverted-halls',title:'Inverted Halls',                         src:'/audio/demos/inverted-halls.mp3',                dur:352},
    {id:'bottom',        title:'The Bottom',                             src:'/audio/demos/the-bottom.mp3',                    dur:428},
    {id:'relay',         title:'Relay This Through the Depths',          src:'/audio/demos/relay-this-through-the-depths.mp3', dur:589},
    {id:'gravitational', title:'Gravitational',                          src:'/audio/demos/gravitational.mp3',                 dur:223},
    {id:'alpha',         title:'Alpha',                                  src:'/audio/worlds/abstract-objects.mp3',             dur:350},
    {id:'underbrush',    title:'The Underbrush',                         src:'/audio/worlds/enchanted-forest.mp3',             dur:352},
    {id:'level-1',       title:'Level 1',                                src:'/audio/worlds/lost-wing.mp3',                    dur:238},
    {id:'ultraviolet',   title:'Ultraviolet',                            src:'/audio/worlds/radiation.mp3',                    dur:240},
    {id:'oumuamua',      title:'Star Ø Object 1 (\'Oumuamua)',           src:'/audio/worlds/stellar-cartography.mp3',          dur:341},
    {id:'golden-age',    title:'Golden Age',                             src:'/audio/worlds/virtual-history.mp3',              dur:273}
  ],
  // The name comes from the link, so anyone can change it: keep it short and plain.
  cleanName:function(s){
    s=String(s||'').normalize('NFC').replace(/[^\p{L}\p{M}\p{N} &'’.,!+#()\-–]/gu,' ').replace(/\s+/g,' ').trim();
    return Array.from(s).slice(0,40).join('').trim();
  },
  time:function(d){return Math.floor(d/60)+':'+('0'+d%60).slice(-2);}
};
