using UnityEngine;

public class Player : MonoBehaviour
{

    private void OnTriggerEnter(Collider other)
    {
        if (other.TryGetComponent<Chest>(out var _chest))
        {
            _chest.PlayAnim();
        }
    }
}
