import * as S from './Placeholder.style';
import { Spinner } from 'components/spinner';

const Placeholder = () => {
  return (
    <S.PlaceholderContainer>
      <Spinner />
    </S.PlaceholderContainer>
  );
};

export default Placeholder;
