import AssetVersioningCard from './asset-versioning';
import CDNManagementCard from './cdn-management';
import DirectoryAssignmentCard from './directory-assignment';
import DomainManagementCard from './domain-management';
import FirebaseStorageCard from './firebase-storage';
import IntelligentConfiguratorCard from './intelligent-configurator';
import S3BucketsCard from './s3-buckets';

export default function Dashboard() {
  return (
    <main className="flex-1 p-4 sm:p-6 md:p-8">
      <div className="mx-auto grid max-w-screen-2xl auto-rows-fr grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        <div className="col-span-1 md:col-span-2 lg:col-span-3 xl:col-span-4">
          <IntelligentConfiguratorCard />
        </div>
        <div className="col-span-1 md:col-span-1 lg:col-span-1 xl:col-span-2">
            <DomainManagementCard />
        </div>
        <div className="col-span-1 md:col-span-1 lg:col-span-2 xl:col-span-2">
            <DirectoryAssignmentCard />
        </div>
        <div className="col-span-1">
          <CDNManagementCard />
        </div>
        <div className="col-span-1">
          <S3BucketsCard />
        </div>
        <div className="col-span-1">
          <FirebaseStorageCard />
        </div>
        <div className="col-span-1">
          <AssetVersioningCard />
        </div>
      </div>
    </main>
  );
}
