import { ResponsivePie } from '@nivo/pie'

const MyPie = ({ data }: { data: object[] } /* see data tab */) => (
    <ResponsivePie /* or Pie for fixed dimensions */
        data={data}
        margin={{ top: 40, right: 80, bottom: 80, left: 80 }}
        innerRadius={.5}
        enableArcLabels={false}
        enableArcLinkLabels={false}
        padAngle={.6}
        cornerRadius={2}
        activeOuterRadiusOffset={7}
        colors={{ datum: "data.color" }}
        borderWidth={1}
        borderColor={{ from: "color", modifiers: [["darker", 0.2]] }}
        legends={[
            {
                anchor: "bottom",
                direction: "row",
                translateY: -35,
                translateX: -30,
                itemWidth: 100,
                itemHeight: 18,
                padding: 10,
                symbolShape: "circle",
                symbolSpacing: 35,
                itemDirection: "right-to-left",
            },
        ]}
    />
)

export default MyPie