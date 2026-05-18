export { NavigationProvider, useNavigation, HIDE_BOTTOM_NAV_PAGES } from './navigation'
export { HomeProvider, useHome } from './home'
export { ServiceProvider, useService } from './service'
export { ARProvider, useAR } from './ar'
export { PlanningProvider, usePlanning } from './planning'
export { SoulProvider, useSoul } from './soul'
export { ShopProvider, useShop } from './shop'
export { ProfileProvider, useProfile } from './profile'
export { ExploreProvider, useExplore } from './explore'

import type { ReactNode } from 'react'
import { NavigationProvider } from './navigation'
import { HomeProvider } from './home'
import { ServiceProvider } from './service'
import { ARProvider } from './ar'
import { PlanningProvider } from './planning'
import { SoulProvider } from './soul'
import { ShopProvider } from './shop'
import { ProfileProvider } from './profile'
import { ExploreProvider } from './explore'

export function CompositeProvider({ children }: { children: ReactNode }) {
  return (
    <NavigationProvider>
      <HomeProvider>
        <ServiceProvider>
          <PlanningProvider>
            <SoulProvider>
              <ARProvider>
                <ShopProvider>
                  <ProfileProvider>
                    <ExploreProvider>
                      {children}
                    </ExploreProvider>
                  </ProfileProvider>
                </ShopProvider>
              </ARProvider>
            </SoulProvider>
          </PlanningProvider>
        </ServiceProvider>
      </HomeProvider>
    </NavigationProvider>
  )
}
