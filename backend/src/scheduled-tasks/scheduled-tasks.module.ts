import { Module } from '@nestjs/common';
import { AttendanceModule } from '../attendance/attendance.module';
import { AutoCheckoutJob } from './auto-checkout.job';

/**
 * Nightly attendance housekeeping. There is deliberately no job that creates leave: a working day with no
 * check-in and no approved leave simply shows as "absent". Leave exists only when a person asks for it.
 */
@Module({
  imports: [AttendanceModule],
  providers: [AutoCheckoutJob],
})
export class ScheduledTasksModule {}
