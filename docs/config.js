export const config = {
  "id": "deep",
  "name": "DeepFake Identity Guard",
  "accent": "#70caff",
  "description": "A review board for simulated image authenticity findings and human review decisions.",
  "listTitle": "Review cases",
  "action": "Add review case",
  "titleField": "name",
  "fields": [
    {
      "key": "name",
      "label": "Case name"
    },
    {
      "key": "signal",
      "label": "Simulated signal",
      "options": [
        "Boundary mismatch",
        "Lighting inconsistency",
        "Texture anomaly",
        "No signal"
      ]
    },
    {
      "key": "status",
      "label": "Review status",
      "options": [
        "Pending",
        "Reviewed",
        "Escalated"
      ]
    }
  ],
  "seed": [
    {
      "name": "Sample portrait A",
      "signal": "Boundary mismatch",
      "status": "Pending"
    },
    {
      "name": "Sample image B",
      "signal": "No signal",
      "status": "Reviewed"
    }
  ],
  "metrics": [
    {
      "label": "Cases"
    },
    {
      "label": "Pending",
      "match": [
        "status",
        "Pending"
      ]
    },
    {
      "label": "Escalated",
      "match": [
        "status",
        "Escalated"
      ]
    }
  ],
  "disclaimer": "Synthetic findings only; no image detection is performed"
};
