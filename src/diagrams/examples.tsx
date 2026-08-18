import { Arrow, Box, Canvas, Oval, Text } from '../components/HandDrawn'

export function Diagram() {
  return (
    <div className="gallery">
      <header className="gallery-intro">
        <h1>Hand-drawn diagrams</h1>
        <p>Simple visuals for processes, loops, and systems.</p>
      </header>

      <section className="example">
        <h2>Process</h2>
        <ProcessDiagram />
      </section>

      <section className="example">
        <h2>Feedback loop</h2>
        <FeedbackDiagram />
      </section>

      <section className="example">
        <h2>System map</h2>
        <SystemDiagram />
      </section>
    </div>
  )
}

function ProcessDiagram() {
  return (
    <Canvas width={1200} height={450} label="A three-step process">
      <Text x={600} y={55} weight={700}>
        From idea to visual
      </Text>

      <Arrow from={[340, 235]} to={[470, 235]} />
      <Arrow from={[730, 235]} to={[860, 235]} />

      <Box x={80} y={165} width={260} height={140} />
      <Text x={210} y={235} weight={700}>
        Think
      </Text>

      <Oval cx={600} cy={235} rx={130} ry={70} />
      <Text x={600} y={235} weight={700}>
        Shape
      </Text>

      <Box x={860} y={165} width={260} height={140} />
      <Text x={990} y={235} weight={700}>
        Share
      </Text>
    </Canvas>
  )
}

function FeedbackDiagram() {
  return (
    <Canvas width={1200} height={540} label="A continuous feedback loop">
      <Text x={600} y={55} weight={700}>
        Learn continuously
      </Text>

      <Arrow from={[335, 220]} to={[480, 220]} />
      <Arrow from={[720, 220]} to={[865, 220]} />
      <Arrow from={[990, 295]} to={[720, 415]} bend={30} />
      <Arrow from={[480, 415]} to={[275, 285]} bend={30} />

      <Oval cx={210} cy={220} rx={125} ry={75} />
      <Text x={210} y={220} weight={700}>
        Listen
      </Text>

      <Box x={480} y={145} width={240} height={150} />
      <Text x={600} y={220} weight={700}>
        Learn
      </Text>

      <Oval cx={990} cy={220} rx={125} ry={75} />
      <Text x={990} y={220} weight={700}>
        Build
      </Text>

      <Box x={480} y={340} width={240} height={150} />
      <Text x={600} y={415} weight={700}>
        Measure
      </Text>
    </Canvas>
  )
}

function SystemDiagram() {
  return (
    <Canvas width={1200} height={520} label="A simple support system map">
      <Text x={600} y={55} weight={700}>
        Support system
      </Text>

      <Arrow from={[315, 305]} to={[465, 305]} />
      <Arrow from={[735, 305]} to={[885, 305]} />
      <Arrow from={[585, 220]} to={[465, 165]} bend={15} dashed />
      <Arrow from={[615, 220]} to={[735, 165]} bend={-15} dashed />

      <Box x={70} y={230} width={245} height={150} />
      <Text x={192} y={305} weight={700}>
        Customer
      </Text>

      <Oval cx={600} cy={305} rx={135} ry={85} />
      <Text x={600} y={305} weight={700}>
        AI agent
      </Text>

      <Box x={885} y={230} width={245} height={150} />
      <Text x={1008} y={305} weight={700}>
        Answer
      </Text>

      <Box x={270} y={115} width={190} height={100} />
      <Text x={365} y={165} weight={700}>
        Help docs
      </Text>

      <Box x={740} y={115} width={190} height={100} />
      <Text x={835} y={165} weight={700}>
        Account data
      </Text>
    </Canvas>
  )
}
