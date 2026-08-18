import { Arrow, Box, Canvas, Oval, Text } from '../components/HandDrawn'

export function Diagram() {
  return (
    <div className="gallery article-diagram">
      <header className="article-header">
        <h1>Reliable tool calling</h1>
      </header>

      <ArticleSection headline="Tools turn a question into an accurate action.">
        <Canvas width={1200} height={650} label="A customer question becomes an accurate answer through a documentation tool">
          <Box x={55} y={220} width={250} height={150} />
          <Text x={180} y={270} weight={700}>Customer</Text>
          <Text x={180} y={320}>“What is your</Text>
          <Text x={180} y={350}>refund policy?”</Text>

          <Arrow from={[305, 295]} to={[455, 295]} />

          <Oval cx={585} cy={295} rx={130} ry={80} />
          <Text x={585} y={280} weight={700}>Agent</Text>
          <Text x={585} y={320}>rewrites query</Text>

          <Arrow from={[715, 295]} to={[865, 295]} />

          <Box x={865} y={220} width={280} height={150} />
          <Text x={1005} y={275} weight={700}>Documentation</Text>
          <Text x={1005} y={320}>30-day policy</Text>

          <Arrow from={[1005, 370]} to={[715, 505]} bend={30} />
          <Box x={390} y={455} width={325} height={135} />
          <Text x={552} y={500} weight={700}>Accurate answer</Text>
          <Text x={552} y={540}>with next steps</Text>
        </Canvas>
      </ArticleSection>

      <ArticleSection headline="Ambiguity turns into customer-facing mistakes.">
        <Canvas width={1200} height={650} label="Examples of failures caused by unclear tool choices">
          <Text x={120} y={185} align="start">→ Answered from memory: wrong refund policy</Text>
          <Text x={120} y={295} align="start">→ Skipped navigation: customer stays on the wrong page</Text>
          <Text x={120} y={405} align="start">→ Invented parameters: invalid resource request</Text>
          <Text x={120} y={535} align="start" weight={700}>Too many tools + vague contracts + unclear rules</Text>
        </Canvas>
      </ArticleSection>

      <ArticleSection headline="The model sees the contract—not your execution code.">
        <Canvas width={1200} height={650} label="Bad and good tool definition comparison">
          <Text x={295} y={95} weight={700}>Bad</Text>
          <Box x={70} y={135} width={450} height={385} />
          <Text x={115} y={200} align="start" weight={700}>get_data</Text>
          <Text x={115} y={265} align="start">“Gets data”</Text>
          <Text x={115} y={330} align="start">id: string</Text>
          <Text x={115} y={430} align="start">Which data? When?</Text>
          <Text x={115} y={470} align="start">What does id look like?</Text>

          <Text x={905} y={95} weight={700}>Good</Text>
          <Box x={620} y={135} width={510} height={385} />
          <Text x={665} y={200} align="start" weight={700}>get_order_status</Text>
          <Text x={665} y={265} align="start">Status + tracking + ETA</Text>
          <Text x={665} y={330} align="start">order_id: ORD-XXXXX</Text>
          <Text x={665} y={430} align="start">One purpose.</Text>
          <Text x={665} y={470} align="start">One recognizable input.</Text>
        </Canvas>
      </ArticleSection>

      <ArticleSection headline="Tell the agent exactly when—and when not—to call.">
        <Canvas width={1200} height={650} label="A prompt section with concrete tool calling instructions">
          <Box x={105} y={80} width={990} height={500} radius={12} />
          <Text x={155} y={140} align="start" weight={700}>## Tools</Text>
          <Text x={155} y={235} align="start">• Search documentation for every customer question.</Text>
          <Text x={195} y={275} align="start">Always include categories; retry up to 3 times.</Text>
          <Text x={155} y={370} align="start">• Never update a customer without explicit permission.</Text>
          <Text x={155} y={465} align="start">• Check order status only for a specific order.</Text>
        </Canvas>
      </ArticleSection>

      <ArticleSection headline="Simpler tools make the choice easier.">
        <Canvas width={1200} height={650} label="Many resource-specific tools consolidate into one action-based tool">
          <Text x={255} y={90} weight={700}>25 resource × action tools</Text>
          <Box x={70} y={145} width={370} height={350} />
          <Text x={120} y={210} align="start">get_product</Text>
          <Text x={120} y={275} align="start">edit_order</Text>
          <Text x={120} y={340} align="start">create_invoice</Text>
          <Text x={120} y={405} align="start">delete_post ...</Text>

          <Arrow from={[440, 320]} to={[690, 320]} />

          <Text x={910} y={90} weight={700}>One clear operation boundary</Text>
          <Box x={690} y={185} width={440} height={270} />
          <Text x={910} y={250} weight={700}>manage_order</Text>
          <Text x={910} y={320}>action: create | read</Text>
          <Text x={910} y={355}>update | cancel</Text>
          <Text x={910} y={410}>order_id when required</Text>
        </Canvas>
      </ArticleSection>

      <ArticleSection headline="MCP gets noisy when every tool loads up front.">
        <Canvas width={1200} height={650} label="MCP tool filtering keeps irrelevant tools out of agent context">
          <Box x={60} y={105} width={250} height={120} />
          <Text x={185} y={165} weight={700}>Jira MCP</Text>
          <Box x={60} y={265} width={250} height={120} />
          <Text x={185} y={325} weight={700}>Confluence MCP</Text>
          <Box x={60} y={425} width={250} height={120} />
          <Text x={185} y={485} weight={700}>Bitbucket MCP</Text>

          <Arrow from={[310, 165]} to={[525, 255]} bend={-20} />
          <Arrow from={[310, 325]} to={[525, 325]} />
          <Arrow from={[310, 485]} to={[525, 395]} bend={20} />

          <Box x={525} y={245} width={250} height={160} />
          <Text x={650} y={305} weight={700}>50 loaded tools</Text>
          <Text x={650} y={350}>most never used</Text>

          <Arrow from={[775, 325]} to={[915, 325]} />

          <Oval cx={1030} cy={325} rx={115} ry={90} />
          <Text x={1030} y={290} weight={700}>Filter</Text>
          <Text x={1030} y={330}>or load</Text>
          <Text x={1030} y={370}>on demand</Text>
        </Canvas>
      </ArticleSection>

      <ArticleSection headline="Match model capacity to agent complexity.">
        <Canvas width={1200} height={650} label="Small and large models matched to different tool complexity">
          <Box x={90} y={140} width={420} height={350} />
          <Text x={300} y={210} weight={700}>Small model</Text>
          <Text x={300} y={290}>narrow scope</Text>
          <Text x={300} y={340}>a few clear tools</Text>
          <Text x={300} y={420}>faster + cheaper</Text>

          <Box x={690} y={140} width={420} height={350} />
          <Text x={900} y={210} weight={700}>Larger model</Text>
          <Text x={900} y={290}>complex agent</Text>
          <Text x={900} y={340}>more tools + rules</Text>
          <Text x={900} y={420}>slower + stronger</Text>
        </Canvas>
      </ArticleSection>

      <ArticleSection headline="Reliable tool calling is an iteration loop.">
        <Canvas width={1200} height={650} label="Observe, evaluate, and improve tool calling in a continuous loop">
          <Oval cx={220} cy={300} rx={130} ry={80} />
          <Text x={220} y={300} weight={700}>Observe calls</Text>

          <Arrow from={[330, 250]} to={[470, 195]} />
          <Box x={470} y={120} width={260} height={150} />
          <Text x={600} y={175} weight={700}>Evaluate</Text>
          <Text x={600} y={220}>misses + errors</Text>

          <Arrow from={[730, 195]} to={[870, 250]} />
          <Oval cx={980} cy={300} rx={130} ry={80} />
          <Text x={980} y={280} weight={700}>Improve</Text>
          <Text x={980} y={325}>tools + prompts</Text>

          <Arrow from={[980, 380]} to={[730, 505]} />
          <Box x={470} y={440} width={260} height={130} />
          <Text x={600} y={485} weight={700}>Load only</Text>
          <Text x={600} y={530}>what is needed</Text>

          <Arrow from={[470, 505]} to={[220, 380]} />
        </Canvas>
      </ArticleSection>
    </div>
  )
}

function ArticleSection({ headline, children }: { headline: string; children: React.ReactNode }) {
  return (
    <section className="article-section">
      <h2>{headline}</h2>
      {children}
    </section>
  )
}
