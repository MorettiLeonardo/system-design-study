/** The address is #/topic/part or #/roadmap/step. Without a first part it is the home page. */
const read = () => {
  const [id = '', part = ''] = location.hash.replace(/^#\/?/, '').split('/');
  return { id, part };
};

export const route = $state(read());

addEventListener('hashchange', () => Object.assign(route, read()));
