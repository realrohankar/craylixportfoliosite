// EDIT YOUR CONTENT HERE.
// Images: put files in an "images" folder and set src, e.g. src:'images/wireframe.png'.
// An empty src shows a color block.
// Blocks you can add in any section, in any order:
//   {text:'...'}  {h3:'...'}  {src:'', caption:'...', color:'#ccc'}  {quote:'...', by:'...'}

const img = (caption, color) => ({src:'', caption, color});

const template = () => [
  {name:'Overview', title:'What the project is about', blocks:[
    {text:'Describe the project, who it is for and what you set out to do.'},
    {h3:'The impact'}, {text:'What changed because of your work?'}]},
  {name:'Problem', title:'The problem to solve', blocks:[
    {text:'Explain what was not working.'}, img('Before: the main pain points','#cfd6e4')]},
  {name:'Research', title:'What I looked into', blocks:[
    {text:'References, interviews, playtests.'}, img('Research board','#f2d675'),
    {h3:'What we learned'}, {text:'Your key findings.'},
    {quote:'A useful piece of feedback goes here.', by:'Name, role'}]},
  {name:'Ideation', title:'Exploring directions', blocks:[
    {text:'Sketches, blockouts and early concepts.'}, img('Early concepts','#d9d9de')]},
  {name:'Designs', title:'The final result', blocks:[
    {text:'Walk through the finished work.'}, img('Final view 1','#a8c8e8'),
    img('Final view 2','#243a73'), img('Final view 3','#1b2840')]},
  {name:'Lessons', title:'What I took away', blocks:[{text:'What you would keep or change next time.'}]}
];

const make = (title, client, year, color) => ({
  title, client, year, color,
  cover: '',            // image for the home card and page header
  summary: 'A short one or two line summary of the project.',
  facts: {Role:'Your role', Timeline:'Month Year', Team:'Team size', Platform:'Platform'},
  sections: template()  // replace with your own array to customise one project
});

const PROJECTS = [
  make('Making financial data easier to understand','Aviera','2026','#a8c8e8'),
  make('Creating a music discovery app','Lumix','2025','#ff9ac4'),
  make('Designing a portfolio','Personal project','2025','#ff8f6b'),
  make('Expanding Aviera for finance teams','Aviera','2024','#b9d0ee')
];
