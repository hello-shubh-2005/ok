import cron from 'node-cron';
import PlacementDrive from '../models/PlacementDrive.js';
import { emitToUser } from '../sockets/socketHandler.js';
import { logger } from '../utils/logger.js';

// Check for upcoming placement deadlines every hour
const startPlacementCron = () => {
    cron.schedule('0 * * * *', async () => {
        try {
            const now = new Date();
            const tomorrow = new Date(now.getTime() + 24 * 60 * 60 * 1000);

            // Find drives with deadlines in the next 24 hours
            const upcomingDrives = await PlacementDrive.find({
                deadline: { $gte: now, $lte: tomorrow },
                status: 'active',
            });

            for (const drive of upcomingDrives) {
                // Notify subscribed users
                if (drive.notifyUsers && drive.notifyUsers.length > 0) {
                    for (const userId of drive.notifyUsers) {
                        emitToUser(userId, 'notification', {
                            type: 'placement_deadline',
                            title: `Deadline Alert: ${drive.company}`,
                            message: `Application deadline for ${drive.company} - ${drive.role} is in less than 24 hours!`,
                            driveId: drive._id,
                            timestamp: new Date(),
                        });
                    }
                }
            }

            if (upcomingDrives.length > 0) {
                logger.success(`Placement cron: Sent ${upcomingDrives.length} deadline alerts`);
            }
        } catch (error) {
            logger.error(`Placement cron error: ${error.message}`);
        }
    });

    logger.success('Placement drive cron job started (hourly)');
};

export default startPlacementCron;
