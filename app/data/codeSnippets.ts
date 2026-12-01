export type LabTab = 'frontend' | 'backend' | 'database' | 'architecture'

export interface Snippet {
  id: LabTab
  filename: string
  language: string
  lines: { type: 'comment' | 'code'; html: string }[]
}

export const snippets: Snippet[] = [
  {
    id: 'frontend',
    filename: 'Interface.vue',
    language: 'vue',
    lines: [
      { type: 'comment', html: '// Component architecture, not page soup.' },
      { type: 'code', html: '<span class="kw">const</span> product = {' },
      { type: 'code', html: '  stack: [<span class="st">"React"</span>, <span class="st">"Vue"</span>, <span class="st">"JavaScript"</span>],' },
      { type: 'code', html: '  principle: <span class="st">"One component. One job."</span>,' },
      { type: 'code', html: '  motion: <span class="st">"Purposeful, interruptible, reduced-motion aware"</span>' },
      { type: 'code', html: '}' },
      { type: 'code', html: '' },
      { type: 'code', html: '<span class="kw">function</span> <span class="fn">composeView</span>(data, ui) {' },
      { type: 'code', html: '  <span class="kw">return</span> ui.map(<span class="fn">block</span> => block.render(data))' },
      { type: 'code', html: '}' }
    ]
  },
  {
    id: 'backend',
    filename: 'server.js',
    language: 'javascript',
    lines: [
      { type: 'comment', html: '// Express stays thin. Rules live in one place.' },
      { type: 'code', html: '<span class="kw">import</span> express <span class="kw">from</span> <span class="st">"express"</span>' },
      { type: 'code', html: '' },
      { type: 'code', html: '<span class="kw">const</span> app = express()' },
      { type: 'code', html: 'app.use(express.json())' },
      { type: 'code', html: '' },
      { type: 'code', html: 'app.post(<span class="st">"/api/projects"</span>, <span class="kw">async</span> (req, res) => {' },
      { type: 'code', html: '  <span class="kw">const</span> payload = validate(req.body)' },
      { type: 'code', html: '  <span class="kw">const</span> record = <span class="kw">await</span> Project.create(payload)' },
      { type: 'code', html: '  res.status(<span class="nm">201</span>).json(record)' },
      { type: 'code', html: '})' }
    ]
  },
  {
    id: 'database',
    filename: 'project.model.js',
    language: 'javascript',
    lines: [
      { type: 'comment', html: '// Documents should read like the product, not the ORM.' },
      { type: 'code', html: '<span class="kw">const</span> projectSchema = {' },
      { type: 'code', html: '  title: { type: String, required: <span class="kw">true</span> },' },
      { type: 'code', html: '  slug: { type: String, unique: <span class="kw">true</span> },' },
      { type: 'code', html: '  stack: [String],' },
      { type: 'code', html: '  year: String,' },
      { type: 'code', html: '  published: { type: Boolean, default: <span class="kw">false</span> }' },
      { type: 'code', html: '}' }
    ]
  },
  {
    id: 'architecture',
    filename: 'system.ts',
    language: 'typescript',
    lines: [
      { type: 'comment', html: '// The city is a diagram of the stack.' },
      { type: 'code', html: '<span class="kw">const</span> developer = {' },
      { type: 'code', html: '  stack: [' },
      { type: 'code', html: '    <span class="st">"React"</span>,' },
      { type: 'code', html: '    <span class="st">"Vue"</span>,' },
      { type: 'code', html: '    <span class="st">"JavaScript"</span>,' },
      { type: 'code', html: '    <span class="st">"Node"</span>,' },
      { type: 'code', html: '    <span class="st">"Express"</span>,' },
      { type: 'code', html: '    <span class="st">"MongoDB"</span>' },
      { type: 'code', html: '  ],' },
      { type: 'code', html: '  mindset: <span class="st">"Build simple. Think deeply."</span>' },
      { type: 'code', html: '}' }
    ]
  }
]
