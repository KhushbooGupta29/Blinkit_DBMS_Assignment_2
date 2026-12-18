[
  {
    $match: {
      $or: [
        {
          campaign_id: null
        },
        {
          campaign_name: null
        },
        {
          date: null
        },
        {
          target_audience: null
        },
        {
          channel: null
        },
        {
          impressions: null
        },
        {
          clicks: null
        },
        {
          conversions: null
        },
        {
          spend: null
        },
        {
          revenue_generated: null
        },
        {
          roas: null
        }
      ]
    }
  }
]