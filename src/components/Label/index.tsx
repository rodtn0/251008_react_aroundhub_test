import styled from '@emotion/styled';
import exp from 'node:constants';

const Container = styled.label``;

interface Props {
  data: number;
}

export const Label = (props: Props) => {
  return <Container>{props.data}</Container>;
};
