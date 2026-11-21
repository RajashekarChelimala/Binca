import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/db';
import { Inquiry } from '@/models/Inquiry';
import { getCurrentAdmin } from '@/lib/auth';
import { recordAuditLog } from '@/lib/audit';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const admin = await getCurrentAdmin();
    if (!admin) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = await params;
    await connectToDatabase();
    const inquiry = await Inquiry.findById(id).populate('productId').lean();

    if (!inquiry) {
      return NextResponse.json({ error: 'Inquiry not found' }, { status: 404 });
    }

    return NextResponse.json({ inquiry });
  } catch (error) {
    console.error('Error fetching inquiry:', error);
    return NextResponse.json({ error: 'Failed to retrieve inquiry' }, { status: 500 });
  }
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const admin = await getCurrentAdmin();
    if (!admin) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = await params;
    const body = await request.json();
    const { status, internalNotes, assignedTo, statusNote } = body;

    await connectToDatabase();
    const inquiry = await Inquiry.findById(id);

    if (!inquiry) {
      return NextResponse.json({ error: 'Inquiry not found' }, { status: 404 });
    }

    const oldStatus = inquiry.status;

    if (status && status !== inquiry.status) {
      inquiry.status = status;
      inquiry.statusHistory.push({
        status,
        changedBy: `${admin.name} (${admin.email})`,
        note: statusNote || `Status changed from ${oldStatus} to ${status}`,
        timestamp: new Date(),
      });
    }

    if (typeof internalNotes === 'string') {
      inquiry.internalNotes = internalNotes;
    }

    if (typeof assignedTo === 'string') {
      inquiry.assignedTo = assignedTo;
    }

    await inquiry.save();

    await recordAuditLog({
      action: 'UPDATE_INQUIRY',
      adminId: admin.userId,
      adminEmail: admin.email,
      entityType: 'Inquiry',
      entityId: id,
      details: { oldStatus, newStatus: inquiry.status, assignedTo: inquiry.assignedTo },
    });

    return NextResponse.json({ success: true, inquiry });
  } catch (error) {
    console.error('Error updating inquiry:', error);
    return NextResponse.json({ error: 'Failed to update inquiry' }, { status: 500 });
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const admin = await getCurrentAdmin();
    if (!admin || admin.role !== 'superadmin') {
      return NextResponse.json({ error: 'Only superadmins can delete inquiries' }, { status: 403 });
    }

    const { id } = await params;
    await connectToDatabase();
    const inquiry = await Inquiry.findByIdAndDelete(id);

    if (!inquiry) {
      return NextResponse.json({ error: 'Inquiry not found' }, { status: 404 });
    }

    await recordAuditLog({
      action: 'DELETE_INQUIRY',
      adminId: admin.userId,
      adminEmail: admin.email,
      entityType: 'Inquiry',
      entityId: id,
      details: { customerName: inquiry.customerName, companyName: inquiry.companyName },
    });

    return NextResponse.json({ success: true, message: 'Inquiry deleted' });
  } catch (error) {
    console.error('Error deleting inquiry:', error);
    return NextResponse.json({ error: 'Failed to delete inquiry' }, { status: 500 });
  }
}
