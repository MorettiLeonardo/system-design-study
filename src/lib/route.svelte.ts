/** The address is #/topic/part. Without a topic it is the home page, without a part the first step. */
const read = () => {
  const [id = '', part = ''] = location.hash.replace(/^#\/?/, '').split('/');
  return { id, part };
};

export const route = $state(read());

addEventListener('hashchange', () => Object.assign(route, read()));
