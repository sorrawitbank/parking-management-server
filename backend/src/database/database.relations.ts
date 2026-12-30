import { defineRelations } from 'drizzle-orm/relations';
import * as schemas from './database.schemas';

export const relations = defineRelations(schemas, (r) => ({
  parkingAssignmentSlots: {
    assignment: r.one.parkingAssignments({
      from: r.parkingAssignmentSlots.assignmentId,
      to: r.parkingAssignments.assignmentId,
      optional: false,
    }),
    slot: r.one.parkingSlots({
      from: r.parkingAssignmentSlots.slotId,
      to: r.parkingSlots.slotId,
      optional: false,
    }),
  },
  parkingAssignmentSlotsWithAssignedDays: {
    assignment: r.one.parkingAssignments({
      from: r.parkingAssignmentSlotsWithAssignedDays.assignmentId,
      to: r.parkingAssignments.assignmentId,
      optional: false,
    }),
    slot: r.one.parkingSlots({
      from: r.parkingAssignmentSlotsWithAssignedDays.slotId,
      to: r.parkingSlots.slotId,
      optional: false,
    }),
  },
  parkingAssignments: {
    assignmentSlots: r.many.parkingAssignmentSlots(),
    assignmentSlotsWithAssignedDays:
      r.many.parkingAssignmentSlotsWithAssignedDays(),
    tenant: r.one.tenants({
      from: r.parkingAssignments.tenantId,
      to: r.tenants.tenantId,
      optional: false,
    }),
    logs: r.many.parkingLogs(),
  },
  parkingSlots: {
    assignmentSlots: r.many.parkingAssignmentSlots(),
    assignmentSlotsWithAssignedDays:
      r.many.parkingAssignmentSlotsWithAssignedDays(),
  },
  tenants: {
    assignments: r.many.parkingAssignments(),
    vehicles: r.many.vehicles(),
  },
  parkingLogs: {
    logEntries: r.many.parkingLogEntries(),
    assignment: r.one.parkingAssignments({
      from: r.parkingLogs.assignmentId,
      to: r.parkingAssignments.assignmentId,
      optional: false,
    }),
    tenant: r.one.tenants({
      from: r.parkingLogs.assignmentId.through(
        r.parkingAssignments.assignmentId,
      ),
      to: r.tenants.tenantId.through(r.parkingAssignments.tenantId),
      optional: false,
    }),
    userCreate: r.one.users({
      from: r.parkingLogs.createdBy,
      to: r.users.userId,
      optional: false,
      alias: 'parkingLogs_createdBy_users_userId',
    }),
    userReview: r.one.users({
      from: r.parkingLogs.reviewedBy,
      to: r.users.userId,
      optional: true,
      alias: 'parkingLogs_reviewedBy_users_userId',
    }),
  },
  parkingLogEntries: {
    logRevisions: r.many.parkingLogRevisions(),
    log: r.one.parkingLogs({
      from: r.parkingLogEntries.logId,
      to: r.parkingLogs.logId,
      optional: false,
    }),
    assignment: r.one.parkingAssignments({
      from: r.parkingLogEntries.logId.through(r.parkingLogs.logId),
      to: r.parkingAssignments.assignmentId.through(r.parkingLogs.assignmentId),
      optional: false,
    }),
  },
  parkingLogRevisions: {
    entry: r.one.parkingLogEntries({
      from: r.parkingLogRevisions.logEntryId,
      to: r.parkingLogEntries.logEntryId,
      optional: false,
    }),
    userRevise: r.one.users({
      from: r.parkingLogRevisions.revisedBy,
      to: r.users.userId,
      optional: false,
      alias: 'parkingLogRevisions_revisedBy_users_userId',
    }),
  },
  users: {
    createdLogs: r.many.parkingLogs({
      alias: 'parkingLogs_createdBy_users_userId',
    }),
    reviewedLogs: r.many.parkingLogs({
      alias: 'parkingLogs_reviewedBy_users_userId',
    }),
    revisedLogEntries: r.many.parkingLogRevisions({
      alias: 'parkingLogRevisions_revisedBy_users_userId',
    }),
  },
  vehicles: {
    province: r.one.provinces({
      from: r.vehicles.provinceId,
      to: r.provinces.provinceId,
      optional: false,
    }),
    tenant: r.one.tenants({
      from: r.vehicles.tenantId,
      to: r.tenants.tenantId,
      optional: false,
    }),
    vehicleBrand: r.one.vehicleBrands({
      from: r.vehicles.vehicleBrandId,
      to: r.vehicleBrands.vehicleBrandId,
      optional: true,
    }),
    vehicleType: r.one.vehicleTypes({
      from: r.vehicles.vehicleTypeId,
      to: r.vehicleTypes.vehicleTypeId,
      optional: false,
    }),
  },
  provinces: {
    vehicles: r.many.vehicles(),
  },
  vehicleBrands: {
    vehicles: r.many.vehicles(),
  },
  vehicleTypes: {
    vehicles: r.many.vehicles(),
  },
}));
