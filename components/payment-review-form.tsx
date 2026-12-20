'use client';
import { reviewManualPayment } from '@/app/actions/payments';

type PaymentReviewCopy = {
 adminNote: string;
 rejectionPlaceholder: string;
 approveConfirm: string;
 rejectConfirm: string;
 approveAndActivate: string;
 reject: string;
};

export function PaymentReviewForm({submissionId,copy}:{submissionId:string;copy:PaymentReviewCopy}) {
 return <form action={reviewManualPayment} className="auth-form payment-form" onSubmit={(event)=>{
  const submitter=(event.nativeEvent as SubmitEvent).submitter as HTMLButtonElement|null;
  const decision=submitter?.value==='approve'?'approve':'reject';
  if(!window.confirm(decision==='approve'?copy.approveConfirm:copy.rejectConfirm)) event.preventDefault();
 }}>
  <input type="hidden" name="submission_id" value={submissionId}/>
  <label>{copy.adminNote}<input name="admin_note" maxLength={500} placeholder={copy.rejectionPlaceholder}/></label>
  <div className="review-actions">
   <button className="auth-submit" name="decision" value="approve">{copy.approveAndActivate}</button>
   <button className="danger-button" name="decision" value="reject">{copy.reject}</button>
  </div>
 </form>;
}
