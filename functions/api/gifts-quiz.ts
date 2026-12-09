import { handleSiteForm, SiteFormEnv } from '../../worker'

export const onRequestPost = async ({
  request,
  env,
}: {
  request: Request
  env: SiteFormEnv
}) => {
  return handleSiteForm({
    request,
    env,
    pageUrl: 'https://quinnfleur.com/gifts',
    fallbackSubject: 'Gift quiz',
  })
}
