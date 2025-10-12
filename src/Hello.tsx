interface Props {
    name?: string;
    color?: string;
}

export const Hello = ({ name = 'kim', color = 'blue' }: Props) => {
    return <div style={{ color }}>Hello {name}</div>;
};

export default Hello;