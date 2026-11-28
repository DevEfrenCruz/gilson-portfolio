import { useCountUp } from 'react-countup';
import CounterItem from './CounterItem';

function AboutCounter() {
	useCountUp({ ref: 'experienceCounter', end: 10, duration: 2 });
	useCountUp({ ref: 'storesCounter', end: 200, duration: 2 });
	useCountUp({ ref: 'recordsCounter', end: 324, duration: 2 });
	useCountUp({ ref: 'usersCounter', end: 30, duration: 2 });

	return (
		<div className="mt-10 sm:mt-20 bg-primary-light dark:bg-ternary-dark shadow-sm">
			<div className="font-general-medium container mx-auto py-20 block sm:flex sm:justify-between items-center">
				<CounterItem
					title="Years in Audit & Operations"
					counter={<span id="experienceCounter" />}
					measurement="+"
				/>

				<CounterItem
					title="Retail Stores Automated"
					counter={<span id="storesCounter" />}
					measurement="+"
				/>

				<CounterItem
					title="Clinical ML Records Processed"
					counter={<span id="recordsCounter" />}
					measurement="K+"
				/>

				<CounterItem
					title="Active Internal Tool Users"
					counter={<span id="usersCounter" />}
					measurement="+"
				/>
			</div>
		</div>
	);
}

export default AboutCounter;