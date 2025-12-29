import { ClientsList } from '../clients/ClientsList'
import { DevicesList } from '../devices/DevicesList'
import { SubscriptionsList } from '../subscriptions/SubscriptionsList'
import { TariffsList } from '../tariffs/TariffsList'
import { UsersList } from '../users/UsersList'

export function Home() {
  return (
    <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
      <div className="xl:col-span-2 flex flex-col gap-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <ClientsList />
          <SubscriptionsList />
        </div>
        <DevicesList />
      </div>

      <div className="xl:col-span-1 flex flex-col gap-8">
        <TariffsList />
        <UsersList />
      </div>
    </div>
  )
}
