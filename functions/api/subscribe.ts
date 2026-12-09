import { handleBrevoSubscribe, SiteFormEnv } from '../../worker'

export const onRequestPost = async ({
  request,
  env,
}: {
  request: Request
  env: SiteFormEnv
}) => {
  return handleBrevoSubscribe({ request, env })
}
